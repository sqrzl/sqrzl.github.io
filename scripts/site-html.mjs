import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defaultTreeAdapter, parse } from 'parse5';

/** @typedef {import('parse5').DefaultTreeAdapterTypes.Node} Node */
/** @typedef {import('parse5').DefaultTreeAdapterTypes.Element} Element */

export const siteUrl = 'https://sqrzl.github.io/';
/** @param {Element | undefined} node @param {string} name */
export const attribute = (node, name) =>
  node?.attrs.find((item) => item.name === name)?.value;

/** @param {Node} node @returns {Generator<Element>} */
export function* elements(node) {
  if (defaultTreeAdapter.isElementNode(node)) yield node;
  if ('childNodes' in node) {
    for (const child of node.childNodes) yield* elements(child);
  }
}

/** @param {Node} node @returns {string} */
export function text(node) {
  if (defaultTreeAdapter.isTextNode(node)) return node.value;
  if ('tagName' in node && ['script', 'style', 'svg'].includes(node.tagName))
    return '';
  return 'childNodes' in node
    ? node.childNodes.map((child) => text(child)).join('')
    : '';
}

export function documents(output = 'dist/static') {
  const metadata =
    /** @type {import('@askrjs/askr/ssg').SSGMetadata} */
    (JSON.parse(readFileSync(resolve(output, 'metadata.json'), 'utf8')));
  return metadata.routes
    .filter((route) => route.path !== '/404')
    .map((route) => {
      if (route.status !== 'success')
        throw new Error(`Failed route: ${route.path}`);
      const html = readFileSync(resolve(output, route.filePath), 'utf8');
      const document = parse(html);
      const nodes = [...elements(document)];
      const url = new URL(route.path === '/' ? '/' : `${route.path}/`, siteUrl);
      const base = new URL(
        attribute(
          nodes.find((node) => node.tagName === 'base'),
          'href'
        ) ?? './',
        url
      );
      const content =
        nodes.find((node) => node.tagName === 'article') ??
        nodes.find((node) => node.tagName === 'main');
      if (!content) throw new Error(`Missing main content: ${route.path}`);
      return { ...route, html, document, nodes, url, base, content };
    });
}

/** @param {string} path */
export function markdownPath(path) {
  return path === '/'
    ? 'index.md'
    : path === '/docs'
      ? 'docs/index.md'
      : `${path.slice(1)}.md`;
}

/** @param {string} code @param {number} minimum */
function fenceFor(code, minimum) {
  let length = minimum;
  for (const match of code.matchAll(/`+/gu)) {
    length = Math.max(length, match[0].length + 1);
  }
  return '`'.repeat(length);
}

/** @param {Element} table @param {(node: Node) => string} children */
function markdownTable(table, children) {
  const rows = [...elements(table)]
    .filter((item) => item.tagName === 'tr')
    .map((row) =>
      row.childNodes
        .filter(
          (cell) => 'tagName' in cell && ['td', 'th'].includes(cell.tagName)
        )
        .map((cell) => children(cell).trim().replaceAll('|', '\\|'))
    );
  if (rows.length === 0) return '';
  const [header, ...body] = rows;
  const separator = header.map(() => '---');
  const lines = [header, separator, ...body].map(
    (row) => `| ${row.join(' | ')} |`
  );
  return `\n\n${lines.join('\n')}\n\n`;
}

/** @param {Element} node @param {string} value @param {URL} base */
function markdownLink(node, value, base) {
  const href = attribute(node, 'href') ?? '';
  const label = value.trim() || (attribute(node, 'aria-label') ?? '');
  return href && label ? `[${label}](${new URL(href, base)})` : value;
}

/** @param {string} code */
function inlineCode(code) {
  const fence = fenceFor(code, 1);
  const padding = /^[ `]|[ `]$/u.test(code) ? ' ' : '';
  return `${fence}${padding}${code}${padding}${fence}`;
}

// HTML parsing cannot produce NUL text, so this delimiter cannot collide
// with authored prose, attributes or code examples.
const delimiter = String.fromCodePoint(0);
const skippedTags = ['style', 'script', 'svg', 'nav', 'aside', 'button'];

/** @param {string} rendered @param {readonly string[]} codeBlocks */
function restoreCodeBlocks(rendered, codeBlocks) {
  return rendered
    .replaceAll(/[ \t]+\n/gu, '\n')
    .replaceAll(/\n{3,}/gu, '\n\n')
    .trim()
    .split(delimiter)
    .map((part, index) => (index % 2 === 1 ? codeBlocks[Number(part)] : part))
    .join('');
}

/** @param {Node} content @param {URL} base */
export function markdown(content, base) {
  /** @type {string[]} */
  const codeBlocks = [];
  /** @param {Node} node @returns {string} */
  function children(node) {
    return 'childNodes' in node
      ? node.childNodes.map((child) => render(child)).join('')
      : '';
  }
  /** @param {Node} node @returns {string} */
  function render(node) {
    if (defaultTreeAdapter.isTextNode(node))
      return node.value.replaceAll(/\s+/gu, ' ');
    if (!defaultTreeAdapter.isElementNode(node)) return children(node);
    if (skippedTags.includes(node.tagName)) return '';
    if (node.tagName === 'pre') {
      const marker = `${delimiter}${codeBlocks.length}${delimiter}`;
      const code = text(node).replaceAll(/^\n|\n$/gu, '');
      const fence = fenceFor(code, 3);
      codeBlocks.push(`${fence}\n${code}\n${fence}`);
      return `\n\n${marker}\n\n`;
    }
    if (node.tagName === 'table') return markdownTable(node, children);
    const value = children(node);
    if (/^h[1-6]$/u.test(node.tagName))
      return `\n\n${'#'.repeat(Number(node.tagName[1]))} ${value.trim()}\n\n`;
    if (node.tagName === 'a') return markdownLink(node, value, base);
    if (node.tagName === 'code') return inlineCode(text(node));
    if (['strong', 'b'].includes(node.tagName)) return `**${value}**`;
    if (['em', 'i'].includes(node.tagName)) return `*${value}*`;
    if (node.tagName === 'li') return `\n- ${value.trim()}\n`;
    if (node.tagName === 'dt') return `\n- **${value.trim()}**: `;
    if (node.tagName === 'dd') return `${value.trim()}\n`;
    if (node.tagName === 'br') return '\n';
    if (['p', 'ul', 'ol', 'dl', 'section', 'header'].includes(node.tagName))
      return `\n\n${value.trim()}\n\n`;
    return value;
  }
  return `${restoreCodeBlocks(render(content), codeBlocks)}\n`;
}

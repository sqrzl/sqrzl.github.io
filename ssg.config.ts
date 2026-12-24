import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { DocumentRenderArgs } from '@askrjs/askr/ssg';
import { withThemeStyles } from '@askrjs/themes/ssr';

import { registry } from './src/routes';

const clientOutputDir = './dist/client';
const outputDir = './dist/static';
const siteUrl = 'https://sqrzl.github.io';

const routeMetadata: Record<string, { title: string; description: string }> = {
  '/404': {
    title: 'Page not found | Sqrzl',
    description: 'Return to the Sqrzl home page or documentation.',
  },
  '/': {
    title: 'Sqrzl Emulator',
    description:
      'Run object storage, email, messaging, and vault services locally with the Sqrzl emulator.',
  },
  '/docs': {
    title: 'Documentation | Sqrzl Emulator',
    description:
      'Quickstarts and focused guides for running and using the Sqrzl emulator.',
  },
  '/docs/quick-start': {
    title: 'Quickstart | Sqrzl Emulator',
    description:
      'Pull the published Sqrzl Docker image and check the local services.',
  },
  '/docs/admin': {
    title: 'Admin UI and HTTP API | Sqrzl Emulator',
    description:
      'Inspect captures, manage local storage, and automate test setup with the admin HTTP API.',
  },
  '/docs/vault': {
    title: 'Keys and secrets | Sqrzl Emulator',
    description:
      'Connect AWS KMS, AWS Secrets Manager, Azure Key Vault, and Google Cloud KMS clients to Sqrzl.',
  },
  '/docs/mcp': {
    title: 'Model Context Protocol | Sqrzl Emulator',
    description:
      'Connect MCP clients to Sqrzl over Streamable HTTP, discover tools and resources, and configure OAuth.',
  },
  '/docs/s3': {
    title: 'S3 | Sqrzl Emulator',
    description: 'Connect an S3-compatible client to the Sqrzl emulator.',
  },
  '/docs/azure-blob': {
    title: 'Azure Blob Storage | Sqrzl Emulator',
    description: 'Connect an Azure Blob Storage client to Sqrzl.',
  },
  '/docs/gcs': {
    title: 'Google Cloud Storage | Sqrzl Emulator',
    description: 'Connect Google Cloud Storage clients to Sqrzl.',
  },
  '/docs/oci': {
    title: 'OCI Object Storage | Sqrzl Emulator',
    description: 'Configure OCI Object Storage clients for the Sqrzl emulator.',
  },
  '/docs/runtime': {
    title: 'Runtime and diagnostics | Sqrzl Emulator',
    description:
      'Configure admission limits, graceful draining, readiness and metrics.',
  },
  '/docs/configuration': {
    title: 'Configuration | Sqrzl Emulator',
    description:
      'Configure authentication, ports, storage, and request limits.',
  },
  '/docs/persistence': {
    title: 'Data and reset | Sqrzl Emulator',
    description: 'Keep, back up, and reset local Sqrzl emulator data.',
  },
  '/docs/email': {
    title: 'Email | Sqrzl Emulator',
    description:
      'Connect SMTP, SendGrid, Amazon SES v2, or Azure Communication Services Email and inspect captured messages.',
  },
  '/docs/sms': {
    title: 'SMS and MMS | Sqrzl Emulator',
    description:
      'Connect Twilio, Amazon SNS, AWS End User Messaging, or Azure Communication Services SMS and simulate delivery.',
  },
  '/docs/email-and-messaging': {
    title: 'Email and messaging | Sqrzl Emulator',
    description: 'Choose the focused Sqrzl Email or SMS guide.',
  },
  '/docs/compatibility': {
    title: 'Compatibility | Sqrzl Emulator',
    description:
      'Review provider compatibility and supported Sqrzl operations.',
  },
};

const titlePattern = /<title>[\s\S]*?<\/title>/u;
const descriptionPattern =
  /<meta\s+name="description"\s+content="[^"]*"\s*\/>/u;
const appMountPattern = /<div([^>]*\bid=["']app["'][^>]*)>\s*<\/div>/iu;
let clientTemplate: string | undefined;

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function baseHrefForRoute(pathname: string) {
  if (pathname === '/404') return '/';
  const normalizedPath = pathname.replaceAll(/^\/+|\/+$/gu, '');
  const depth = normalizedPath ? normalizedPath.split('/').length : 0;

  return depth > 0 ? '../'.repeat(depth) : './';
}

function metadataTags(path: string, title: string, description: string) {
  const canonicalUrl =
    path === '/404'
      ? `${siteUrl}/404.html`
      : path === '/'
        ? `${siteUrl}/`
        : `${siteUrl}${path.replace(/\/+$/u, '')}/`;
  return [
    path === '/404'
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="describedby" href="${siteUrl}/llms.txt" />`,
    path === '/404'
      ? ''
      : `<link rel="alternate" type="text/markdown" href="${siteUrl}${path === '/' ? '/index.md' : path === '/docs' ? '/docs/index.md' : `${path}.md`}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="Sqrzl" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${siteUrl}/assets/sqrzl.png" />`,
    '<meta property="og:image:alt" content="Sqrzl logo" />',
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function renderDocument({
  appHtml,
  context,
}: {
  readonly appHtml: string;
  readonly context: { readonly route: { readonly path: string } };
}) {
  clientTemplate ??= readFileSync(
    resolve(clientOutputDir, 'index.html'),
    'utf8'
  );
  if (
    !titlePattern.test(clientTemplate) ||
    !descriptionPattern.test(clientTemplate) ||
    !appMountPattern.test(clientTemplate)
  ) {
    throw new Error(
      'Built client template must contain a title, description, and empty #app mount point.'
    );
  }

  const { path } = context.route;
  const { title, description } = routeMetadata[path] ?? routeMetadata['/'];
  return clientTemplate
    .replace(
      titlePattern,
      () =>
        `<title>${escapeHtml(title)}</title>\n    <base href="${baseHrefForRoute(path)}" />`
    )
    .replace(
      descriptionPattern,
      (match) => `${match}\n    ${metadataTags(path, title, description)}`
    )
    .replace(
      appMountPattern,
      (_match, attributes: string) => `<div${attributes}>${appHtml}</div>`
    );
}

export const staticConfig = {
  registry,
  outputDir,
  siteUrl,
  sitemap: {
    resolve: (route: { readonly path: string }) =>
      route.path === '/404'
        ? false
        : {
            url: route.path === '/' ? '/' : `${route.path}/`,
          },
  },
  document: withThemeStyles<DocumentRenderArgs>(renderDocument),
  assets: [
    { from: resolve(clientOutputDir, 'assets'), to: 'assets' },
    { from: resolve(clientOutputDir, 'llms.txt') },
  ],
};

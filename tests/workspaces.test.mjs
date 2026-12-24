import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
const cliRequire = createRequire(require.resolve('@askrjs/cli/package.json'));
const configRequire = createRequire(cliRequire.resolve('@npmcli/config'));
const mapWorkspaces =
  /** @type {(options: {readonly cwd: string, readonly pkg: {readonly workspaces: readonly string[]}}) => Promise<Map<string, string>>} */
  (configRequire('@npmcli/map-workspaces'));
const workspaceRequire = createRequire(
  configRequire.resolve('@npmcli/map-workspaces')
);
const { glob } =
  /** @type {typeof import('glob')} */
  (workspaceRequire('glob'));

/** @param {import('node:test').TestContext} t */
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'sqrzl-workspaces-'));
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
  });
  for (const name of ['alpha', 'beta', 'excluded']) {
    const directory = join(root, 'packages', name);
    mkdirSync(directory, { recursive: true });
    writeFileSync(
      join(directory, 'package.json'),
      JSON.stringify({ name, version: '1.0.0' })
    );
  }
  return root;
}

void test('workspace globs preserve exclusions and explicit reinclusion', async (t) => {
  const root = fixture(t);
  const selected = await mapWorkspaces({
    cwd: root,
    pkg: { workspaces: ['packages/*', '!packages/excluded'] },
  });
  assert.deepEqual(
    [...selected.keys()].sort((a, b) => a.localeCompare(b)),
    ['alpha', 'beta']
  );
  const reincluded = await mapWorkspaces({
    cwd: root,
    pkg: {
      workspaces: ['packages/*', '!packages/excluded', 'packages/excluded'],
    },
  });
  assert.deepEqual(
    [...reincluded.keys()].sort((a, b) => a.localeCompare(b)),
    ['alpha', 'beta', 'excluded']
  );
});

void test('an already cancelled glob does not produce workspace results', async (t) => {
  const root = fixture(t);
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    glob('packages/*', { cwd: root, signal: controller.signal }),
    { name: 'AbortError' }
  );
});

import { setTimeout as delay } from 'node:timers/promises';

const base = new URL(process.env.SITE_URL ?? 'https://sqrzl.github.io/');
const source = process.env.EXPECTED_SOURCE_SHA ?? process.env.GITHUB_SHA;
if (!/^[a-f0-9]{40}$/u.test(source ?? ''))
  throw new Error('An exact expected source SHA is required.');
const deadline = Date.now() + 120000;
let attempt = 0;
while (true) {
  try {
    const revision = `${source}-${attempt}`;
    /** @param {string} path */
    const read = async (path, status = 200) => {
      const url = new URL(path, base);
      url.searchParams.set('revision', revision);
      const response = await fetch(url, {
        headers: { 'cache-control': 'no-cache' },
        signal: AbortSignal.timeout(15000),
      });
      if (response.status !== status)
        throw new Error(`${url.pathname}: HTTP ${response.status}`);
      return response.text();
    };
    const info =
      /** @type {{source_sha: string, dirty_worktree: boolean}} */
      (JSON.parse(await read('build-info.json')));
    if (info.source_sha !== source || info.dirty_worktree !== false)
      throw new Error('Published revision is not the expected clean source.');
    /** @type {readonly (readonly [string, string, number?])[]} */
    const expected = [
      ['', 'Run your cloud services locally'],
      ['__site-check__/nested/missing', 'Page not found', 404],
      ['docs/quick-start/', 'docker pull ghcr.io/sqrzl/sqrzl:latest'],
      ['docs/admin/', 'public/openapi.yml'],
      ['docs/mcp.md', 'needs neither a bearer token'],
      ['docs/vault.md', 'AWS Secrets Manager'],
      ['docs/configuration/', 'TWILIO_ACCOUNT_SID'],
      ['docs/runtime/', 'SQRZL_MAX_CONNECTIONS'],
      ['docs/compatibility/', 'local-core-v1'],
      ['docs/email.md', 'SES_CONFIGURATION_SETS'],
      ['docs/sms.md', 'TWILIO_AUTH_TOKEN'],
      ['llms-full.txt', 'SQRZL_MAX_MCP_SESSIONS'],
    ];
    await Promise.all(
      expected.map(async ([path, content, status]) => {
        if (!(await read(path, status)).includes(content))
          throw new Error(`Published content missing at ${path}`);
      })
    );
    console.log(
      `Verified ${expected.length} published surfaces at ${base} from ${source}.`
    );
    break;
  } catch (error) {
    if (Date.now() >= deadline) throw error;
    console.log(`Waiting for Pages propagation: ${String(error)}`);
    attempt += 1;
    await delay(5000);
  }
}

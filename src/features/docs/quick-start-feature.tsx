import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function QuickStartDocsFeature() {
  return (
    <DocsLayout
      current="quick-start"
      title="Quickstart"
      description="Run Sqrzl in Docker, connect your clients, and check the local services."
    >
      <DocSection title="Run the Docker image">
        <CodeBlock
          code={`docker pull ghcr.io/sqrzl/sqrzl:latest
docker run --rm -d --name sqrzl \\
  -p 127.0.0.1:9000:9000 -p 127.0.0.1:9001:9001 -p 127.0.0.1:2525:2525 \\
  -v sqrzl-blobs:/app/blobs \\
  ghcr.io/sqrzl/sqrzl:latest`}
        />
        <p>
          This runs Sqrzl on loopback with local access enabled and retains data
          in the <code>sqrzl-blobs</code> volume. To require signed provider
          requests and admin sign-in, pass both credential variables from{' '}
          <a href="docs/configuration/">Configuration</a>.
        </p>
      </DocSection>

      <DocSection title="Connect to Sqrzl">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Provider APIs</td>
              <td>
                <code>http://localhost:9000</code>
              </td>
            </tr>
            <tr>
              <td>
                <a href="docs/admin/">Admin UI</a>
              </td>
              <td>
                <code>http://localhost:9001</code>
              </td>
            </tr>
            <tr>
              <td>
                <a href="docs/admin/">Admin HTTP API</a>
              </td>
              <td>
                <code>http://localhost:9001/admin/v1</code>
              </td>
            </tr>
            <tr>
              <td>
                <a href="docs/mcp/">MCP over Streamable HTTP</a>
              </td>
              <td>
                <code>http://localhost:9001/mcp</code>
              </td>
            </tr>
            <tr>
              <td>SMTP capture</td>
              <td>
                <code>localhost:2525</code>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Point SDKs at the provider listener. Connect MCP clients to{' '}
          <code>/mcp</code> without an access token in the default local setup.
        </p>
        <CodeBlock
          code={`curl --fail http://localhost:9000/healthz
curl --fail http://localhost:9001/healthz
docker logs sqrzl`}
        />
      </DocSection>

      <DocSection title="Use Docker Compose">
        <p>
          Use the published image in your own <code>compose.yaml</code>.
        </p>
        <CodeBlock
          code={`services:
  sqrzl:
    image: ghcr.io/sqrzl/sqrzl:latest
    ports:
      - "127.0.0.1:9000:9000"
      - "127.0.0.1:9001:9001"
      - "127.0.0.1:2525:2525"
    volumes:
      - sqrzl-blobs:/app/blobs

volumes:
  sqrzl-blobs:`}
        />
        <CodeBlock
          code={`docker compose pull
docker compose up -d`}
        />
      </DocSection>

      <DocSection title="Build from source">
        <p>Use the repository’s Compose file to run a source checkout.</p>
        <CodeBlock
          code={`git clone https://github.com/sqrzl/sqrzl-emulator.git
cd sqrzl-emulator
docker compose up --build`}
        />
        <p>
          The repository Compose file enables provider authentication and admin
          sign-in with the local credentials <code>admin</code> and{' '}
          <code>sqrzl-secret</code>.
        </p>
      </DocSection>

      <DocSection title="Stop Sqrzl">
        <p>
          Use <code>docker stop --timeout 35 sqrzl</code> for a direct run or{' '}
          <code>docker compose down --timeout 35</code> for Compose. Both allow
          the default 30-second graceful drain and keep the named volume. See{' '}
          <a href="docs/persistence/">Data and reset</a> to back up or remove a
          volume.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

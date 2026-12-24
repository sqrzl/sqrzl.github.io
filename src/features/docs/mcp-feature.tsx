import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function McpDocsFeature() {
  return (
    <DocsLayout
      current="mcp"
      title="Connect an MCP client"
      description="Connect over Streamable HTTP to discover tools, inspect resources, and configure OAuth."
    >
      <DocSection title="Connect to Sqrzl">
        <dl class="settings-list">
          <div>
            <dt>Endpoint</dt>
            <dd>
              <code>http://localhost:9001/mcp</code>
            </dd>
          </div>
          <div>
            <dt>Transport</dt>
            <dd>Streamable HTTP</dd>
          </div>
          <div>
            <dt>Capabilities</dt>
            <dd>Tools and resources</dd>
          </div>
        </dl>
        <p>
          Add the URL to a client that supports Streamable HTTP. The default
          connection needs neither a bearer token nor an admin session cookie.
          To check the endpoint directly, send an initialization request.
        </p>
        <CodeBlock
          code={`curl --fail-with-body -i http://localhost:9001/mcp \\
  -H 'Accept: application/json, text/event-stream' \\
  --json '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"sqrzl-local","version":"1.0"}}}'`}
        />
        <p>
          The endpoint shares the <a href="docs/admin/">admin listener</a>. Use
          its mapped port if it differs from <code>9001</code>. MCP clients
          negotiate the protocol and manage any session IDs.
        </p>
      </DocSection>

      <DocSection title="Tools">
        <p>
          Use <code>tools/list</code> to discover schemas and{' '}
          <code>tools/call</code> to invoke tools on the running Sqrzl version.
          The tool set covers the following operations.
        </p>
        <ul>
          <li>
            Buckets, lifecycle rules, policies, ACLs, and versioning, including{' '}
            <code>bucket_list</code> and <code>bucket_create</code>.
          </li>
          <li>
            Object listing, content, metadata, tags, ACLs, versions, copy,
            delete, and multipart uploads. Binary content uses base64 fields,
            such as <code>object_content_get</code> and{' '}
            <code>object_content_put</code>.
          </li>
          <li>
            Captured email and simulated text messages, including{' '}
            <code>mail_send_simulate</code>, <code>text_send_simulate</code>,
            inbound-message simulation, delivery transitions, and callback
            inspection. SES event tools also configure queue or callback
            destinations.
          </li>
          <li>
            Usage diagnostics through <code>usage_query</code>.
          </li>
        </ul>
        <p>
          Tool calls use the same emulator services and stores as the admin UI
          and admin HTTP API, so changes and captured messages are visible there
          too. Email tools capture messages and text tools simulate delivery;
          neither sends to real recipients. Read tools use{' '}
          <code>sqrzl:read</code>; changes use <code>sqrzl:write</code> when
          OAuth is enabled.
        </p>
        <p>
          Manage failpoint rules, bucket CORS, and queue inspection through the{' '}
          <a href="docs/admin/">admin HTTP API</a>.
        </p>
      </DocSection>

      <DocSection title="Resources and metrics">
        <table>
          <thead>
            <tr>
              <th>Resource or endpoint</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>sqrzl://health</code>
              </td>
              <td>Read the emulator health status as JSON.</td>
            </tr>
            <tr>
              <td>
                <code>sqrzl://usage</code>
              </td>
              <td>
                Read process-local usage rows for provider, bucket, client,
                operation, byte, and list activity.
              </td>
            </tr>
            <tr>
              <td>
                <code>/metrics</code>
              </td>
              <td>
                Export Prometheus text for request counts, bytes, request-size
                histograms, and list activity.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          The usage resource and <code>usage_query</code> accept{' '}
          <code>min_requests</code> and <code>min_bytes</code> thresholds. The
          Prometheus endpoint accepts <code>?min_requests=N</code>. Counters are
          held in memory and reset when Sqrzl restarts. When admin session auth
          is enabled, <code>/metrics</code> uses that admin session.
        </p>
      </DocSection>

      <DocSection title="Optional OAuth">
        <p>
          Provider credentials and admin sign-in leave local MCP token-free by
          default. To require a bearer token, configure OAuth for MCP
          separately. A complete OAuth configuration enables protection when the
          flag is unset. Set <code>SQRZL_MCP_AUTH_ENABLED=false</code> to use
          the local endpoint without a token.
        </p>
        <p>
          Sqrzl does not issue OAuth tokens. It validates bearer tokens against
          the configured JWKS and checks token expiration, issuer, audience, and
          the scope needed for each read or write. The authorization server must
          issue tokens for the exact resource URL.
        </p>
        <table>
          <thead>
            <tr>
              <th>Scope</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>sqrzl:read</code>
              </td>
              <td>Read tools and MCP resources.</td>
            </tr>
            <tr>
              <td>
                <code>sqrzl:write</code>
              </td>
              <td>Tools that create, update, simulate, or delete data.</td>
            </tr>
          </tbody>
        </table>
        <p>
          When OAuth protection is configured, resource metadata is available at{' '}
          <code>/.well-known/oauth-protected-resource/mcp</code>. MCP clients
          send their token in the <code>Authorization: Bearer</code> header;
          admin UI/API cookie sessions remain separate.
        </p>
      </DocSection>

      <DocSection title="OAuth configuration">
        <p>
          Set <code>SQRZL_MCP_AUTH_ENABLED=true</code> and all five
          resource-server values. Replace the example URLs and claim values with
          your authorization server’s configuration.
        </p>
        <CodeBlock
          code={
            'SQRZL_MCP_AUTH_ENABLED=true\nSQRZL_MCP_RESOURCE_URL=https://sqrzl.example/mcp\nSQRZL_MCP_AUTHORIZATION_SERVER=https://auth.example\nSQRZL_MCP_ISSUER=https://auth.example/\nSQRZL_MCP_AUDIENCE=https://sqrzl.example/mcp\nSQRZL_MCP_JWKS_URL=https://auth.example/.well-known/jwks.json'
          }
        />
        <p>
          <code>SQRZL_MCP_RESOURCE_URL</code> must be an absolute URL whose path
          is exactly <code>/mcp</code>. The resource and authorization-server
          URLs can use HTTP for local development; the JWKS URL must use HTTPS.
          The configured issuer and audience must exactly match the access token
          claims. See <a href="docs/configuration/">Configuration</a> for other
          runtime settings.
        </p>
      </DocSection>

      <DocSection title="Browser origins and host names">
        <p>
          The MCP transport accepts loopback hosts by default. Add public HTTP
          Host values with <code>SQRZL_MCP_ALLOWED_HOSTS</code> when using a
          reverse proxy. Browser clients must use an allowed origin; the
          defaults are the local UI origins. Add origins with{' '}
          <code>SQRZL_MCP_ALLOWED_ORIGINS</code>. Non-browser MCP clients that
          omit the <code>Origin</code> header are allowed.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

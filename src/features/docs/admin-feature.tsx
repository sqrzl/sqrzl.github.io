import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function AdminDocsFeature() {
  return (
    <DocsLayout
      current="admin"
      title="Admin UI and HTTP API"
      description="Inspect captured data, configure provider behavior, and automate local test setup."
    >
      <DocSection title="Open the admin UI">
        <p>
          Open <code>http://localhost:9001</code>. Use <strong>Buckets</strong>{' '}
          to manage storage, <strong>Mailboxes</strong> to inspect captured
          email, and <strong>Texts</strong> to view SMS and MMS conversations or
          simulate inbound messages and delivery. The admin listener also serves{' '}
          <a href="docs/mcp/">MCP</a> at <code>/mcp</code>.
        </p>
        <p>
          If the instance has admin authentication enabled, sign in with its
          configured username and password. The{' '}
          <a href="docs/quick-start/">local quickstart</a> also shows an open
          loopback setup for disposable test data.
        </p>
      </DocSection>

      <DocSection title="Call the HTTP API">
        <p>
          Base URL <code>http://localhost:9001/admin/v1</code>. JSON requests
          use <code>Content-Type: application/json</code>. When admin sign-in is
          enabled, use the session cookie returned by{' '}
          <code>POST /auth/login</code>
          on subsequent calls. The example uses the repository Compose
          credentials.
        </p>
        <CodeBlock
          code={`curl --fail-with-body -c sqrzl.cookies \\
  --json '{"username":"admin","password":"sqrzl-secret"}' \\
  http://localhost:9001/admin/v1/auth/login
curl --fail-with-body -b sqrzl.cookies \\
  --json '{"name":"uploads"}' \\
  http://localhost:9001/admin/v1/buckets
curl --fail-with-body -b sqrzl.cookies \\
  http://localhost:9001/admin/v1/buckets`}
        />
        <p>
          For an open instance, call the bucket endpoints directly without the
          login or cookie options. URL-encode paths such as object keys and
          mailbox addresses when placing them in route parameters.
        </p>
      </DocSection>

      <DocSection title="API support">
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Routes and operations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Session</td>
              <td>
                <code>/auth/login</code>, <code>/auth/session</code>, and{' '}
                <code>/auth/logout</code>.
              </td>
            </tr>
            <tr>
              <td>Buckets</td>
              <td>
                <code>/buckets</code> for listing and creation. Bucket resources
                expose ACL, policy, lifecycle, versioning, CORS, and multipart
                upload inspection and abort.
              </td>
            </tr>
            <tr>
              <td>Objects</td>
              <td>
                <code>/buckets/&#123;bucketName&#125;/objects</code> for
                listing, metadata, binary content, ACL, tags, and version
                history.
              </td>
            </tr>
            <tr>
              <td>Email</td>
              <td>
                <code>/mailboxes</code> for captured messages, content, and
                attachments. Use <code>/ses-events</code> and{' '}
                <code>/ses-event-destinations</code> for event simulation, and{' '}
                <code>/sqs-queues/&#123;queue&#125;/messages</code> to inspect
                or purge queued deliveries.
              </td>
            </tr>
            <tr>
              <td>Text messages</td>
              <td>
                <code>/text-conversations</code> for messages and media.
                Configure <code>/text-destinations</code>, simulate inbound and
                delivery events, and retry recorded callbacks.
              </td>
            </tr>
            <tr>
              <td>Fault injection</td>
              <td>
                <code>/failpoints</code> arms, lists, and clears rules. Read
                recent matches from <code>/failpoints/history</code>.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          See the{' '}
          <a href="https://github.com/sqrzl/sqrzl-emulator/blob/main/public/openapi.yml">
            admin OpenAPI reference
          </a>{' '}
          for methods, path parameters, bodies, and response schemas. Provider
          SDKs use the separate listener on port <code>9000</code>.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

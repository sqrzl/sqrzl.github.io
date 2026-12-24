import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function EmailDocsFeature() {
  return (
    <DocsLayout
      current="email"
      title="Email"
      description="Send test messages through local SMTP, SendGrid, Amazon SES, or Azure Communication Services and inspect the captured mail."
    >
      <DocSection title="What Sqrzl does">
        <p>
          Sqrzl accepts outbound mail requests and stores each message locally
          for inspection. It does not relay mail or deliver it to real inboxes.
          Start the emulator with the <a href="docs/quick-start/">quickstart</a>{' '}
          before connecting an SDK.
        </p>
      </DocSection>

      <DocSection title="Choose an endpoint">
        <table>
          <thead>
            <tr>
              <th>Transport</th>
              <th>Local endpoint</th>
              <th>Use it for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">SMTP</th>
              <td data-label="Local endpoint">
                <code>localhost:2525</code>
              </td>
              <td data-label="Use it for">
                Applications that send mail through an SMTP client.
              </td>
            </tr>
            <tr>
              <th scope="row">SendGrid Mail Send v3</th>
              <td data-label="Local endpoint">
                <code>http://localhost:9000</code>
              </td>
              <td data-label="Use it for">
                SendGrid SDKs and requests to <code>/v3/mail/send</code>.
              </td>
            </tr>
            <tr>
              <th scope="row">Amazon SES v2</th>
              <td data-label="Local endpoint">
                <code>http://localhost:9000</code>
              </td>
              <td data-label="Use it for">
                SES v2 <code>SendEmail</code> with simple content.
              </td>
            </tr>
            <tr>
              <th scope="row">Azure Communication Services Email</th>
              <td data-label="Local endpoint">
                <code>http://localhost:9000</code>
              </td>
              <td data-label="Use it for">
                ACS Email send and operation polling.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          The API providers share the HTTP listener with the storage APIs. Set
          the SDK endpoint or base URL to <code>http://localhost:9000</code>.
        </p>
      </DocSection>

      <DocSection title="Connect an SDK">
        <h3>SMTP with Python</h3>
        <CodeBlock
          code={`import smtplib
from email.message import EmailMessage

message = EmailMessage()
message["From"] = "sender@example.com"
message["To"] = "recipient@example.com"
message["Subject"] = "Local Sqrzl test"
message.set_content("This message is captured locally.")

with smtplib.SMTP("127.0.0.1", 2525, timeout=5) as client:
    client.send_message(message)`}
        />
        <p>
          SMTP is plaintext and accepts strict angle-bracket envelope paths. Use
          a client that does not require SMTP AUTH or STARTTLS.
        </p>

        <h3>SendGrid</h3>
        <CodeBlock
          code={`import sendgrid
from sendgrid.helpers.mail import Mail

client = sendgrid.SendGridAPIClient(api_key="local-key")
client.client.host = "http://localhost:9000"
message = Mail(
    from_email="sender@example.com",
    to_emails="recipient@example.com",
    subject="Local Sqrzl test",
    plain_text_content="This message is captured locally.",
)
response = client.send(message)`}
        />
        <p>
          If <code>SENDGRID_API_KEY</code> is set on Sqrzl, pass the same key to
          the SDK. If it is unset, the adapter does not require a SendGrid
          bearer token.
        </p>

        <h3>Amazon SES v2</h3>
        <CodeBlock
          code={`import boto3
from botocore.config import Config

client = boto3.client(
    "sesv2",
    endpoint_url="http://localhost:9000",
    aws_access_key_id="admin",
    aws_secret_access_key="sqrzl-secret",
    region_name="us-east-1",
    config=Config(signature_version="s3v4"),
)
client.send_email(
    FromEmailAddress="sender@example.com",
    Destination={"ToAddresses": ["recipient@example.com"]},
    Content={"Simple": {
        "Subject": {"Data": "Local Sqrzl test"},
        "Body": {"Text": {"Data": "This message is captured locally."}},
    }},
)`}
        />
        <p>
          The credentials above match the checked-in Compose defaults. Use the
          values configured for your local instance if you changed them.
        </p>

        <h3>Azure Communication Services Email</h3>
        <CodeBlock
          code={`import base64
from azure.communication.email import EmailClient
from azure.core.pipeline.transport import RequestsTransport

class LocalHttpTransport(RequestsTransport):
    def send(self, request, **kwargs):
        # The SDK signs its HTTPS URL; Sqrzl serves local HTTP.
        if request.url.startswith("https://"):
            request.url = "http://" + request.url.removeprefix("https://")
        return super().send(request, **kwargs)

access_key = base64.b64encode(b"shared-secret").decode("ascii")
connection = (
    "endpoint=http://localhost:9000;accesskey=" + access_key
)
client = EmailClient.from_connection_string(
    connection,
    transport=LocalHttpTransport(),
)
poller = client.begin_send({
    "senderAddress": "sender@example.com",
    "recipients": {"to": [{"address": "recipient@example.com"}]},
    "content": {
        "subject": "Local Sqrzl test",
        "plainText": "This message is captured locally.",
    },
})
poller.result(timeout=10)`}
        />
        <p>
          Configure <code>ACS_CONNECTION_STRING</code> on Sqrzl with the same
          base64 access key. This transport adapts the official SDK to the
          emulator's local HTTP endpoint after the SDK signs the request.
        </p>
      </DocSection>

      <DocSection title="Configure authentication">
        <table>
          <thead>
            <tr>
              <th>Setting</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>SQRZL_ACCESS_KEY_ID</code> and{' '}
                <code>SQRZL_SECRET_ACCESS_KEY</code>
              </td>
              <td>
                Set both for shared AWS/local-storage credentials and admin
                sign-in. The default Compose values are <code>admin</code> and{' '}
                <code>sqrzl-secret</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SENDGRID_API_KEY</code>
              </td>
              <td>
                Require this bearer token on the SendGrid adapter when set.
              </td>
            </tr>
            <tr>
              <td>
                <code>ACS_CONNECTION_STRING</code>
              </td>
              <td>
                Set <code>endpoint=&lt;url&gt;;accesskey=&lt;base64&gt;</code>{' '}
                to enable ACS HMAC authentication for Email and SMS.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          SES requests use SigV4. SMTP has no authentication. See{' '}
          <a href="docs/configuration/">Configuration</a> for the complete
          environment settings.
        </p>
      </DocSection>

      <DocSection title="Inspect captured mail">
        <p>
          Open <code>http://localhost:9001</code>, sign in if admin
          authentication is enabled, and choose <strong>Mailboxes</strong>.
          Sqrzl creates a mailbox for each recipient and shows the captured
          message content, headers, and attachments where supported.
        </p>
        <p>
          All adapters capture locally. A successful provider-shaped response
          means the request was accepted by the emulator; it does not mean a
          remote mail server sent or delivered the message.
        </p>
      </DocSection>

      <DocSection title="Simulate SES events">
        <p>
          In the Mailboxes UI, open an SES message with a configuration-set
          name. Configure its event destination, choose an event type and
          simulate the event. History shows the payload, callback result and
          pending or completed state. The same workflow is available through the
          admin API and MCP tools.
        </p>
        <p>
          Supported event types are Send, Delivery, Bounce, Complaint, Reject,
          DeliveryDelay and Rendering Failure.{' '}
          <code>SES_CONFIGURATION_SETS</code> optionally restricts accepted
          configuration-set names. These are local simulations, not SES delivery
          to real recipients.
        </p>
        <p>
          A durable intent is recorded before a callback. Reusing the same{' '}
          <code>request_id</code> and payload replays the stored outcome; a
          changed payload is rejected. A pending callback can have an uncertain
          external outcome and is not automatically resent. Check the receiver
          before taking further action.
        </p>
        <p>
          Callbacks default to loopback destinations, reject redirects and have
          a 5000 ms timeout. Configure additional hosts with{' '}
          <code>SQRZL_MAIL_CALLBACK_ALLOWED_HOSTS</code> and the timeout with{' '}
          <code>SQRZL_MAIL_CALLBACK_TIMEOUT_MS</code>. History uses bounded,
          indexed pages.
        </p>
      </DocSection>
      <DocSection title="Read SES events from SQS">
        <p>
          To test the queue consumer your application runs in production,
          configure the destination through the admin listener. For example,
          send this request to port 9001 after signing in if required.
        </p>
        <CodeBlock
          code={`PUT /admin/v1/ses-event-destinations/order-mail
Content-Type: application/json

{"queue":"mail-events","event_types":["Delivery","Bounce","Complaint"]}`}
        />
        <ol>
          <li>
            Send through SES with <code>ConfigurationSetName</code> set to{' '}
            <code>order-mail</code>.
          </li>
          <li>
            Simulate an event with <code>POST /admin/v1/ses-events</code> using
            the returned message ID.
          </li>
          <li>
            Point an SQS SDK client at the provider listener (port 9000), using
            region <code>us-east-1</code> and the same local AWS credentials as
            SES. Call <code>GetQueueUrl</code> for <code>mail-events</code>,
            then pass the returned URL to <code>ReceiveMessage</code>.
          </li>
        </ol>
        <p>
          The message body contains the SNS <code>Notification</code> envelope.
          Its <code>Message</code> string contains the SES event JSON. Set{' '}
          <code>raw_delivery</code> to <code>true</code> to receive the SES
          event JSON directly. The same destination can also retain an HTTP
          callback.
        </p>
        <p>
          Request up to 10 messages per call and long-poll for up to 20 seconds.
          A received message is hidden for 30 seconds by default. Extend or
          release it with <code>ChangeMessageVisibility</code>, and acknowledge
          it with <code>DeleteMessage</code> or <code>DeleteMessageBatch</code>.
          Use the receipt handle from the latest receive. Messages and their
          visibility survive emulator restarts.
        </p>
        <p>
          Use <code>GET /admin/v1/sqs-queues/mail-events/messages</code> to see
          waiting and in-flight messages. Send <code>DELETE</code> to the same
          path to purge both. The queue API supports the standard-queue
          operations listed here through the modern AWS JSON protocol.
        </p>
      </DocSection>
      <DocSection title="Supported behavior">
        <ul>
          <li>
            SMTP accepts a plaintext subset of EHLO/HELO, MAIL FROM, RCPT TO,
            DATA, RSET, NOOP, and QUIT. Recipient fan-out is validated and
            captured atomically.
          </li>
          <li>
            SendGrid supports selected personalizations, to/cc/bcc recipients,
            plain and HTML content, headers, reply-to fields, and base64
            attachments. Its accepted request size is under 30 MB.
          </li>
          <li>
            SES v2 supports <code>Content.Simple</code>, destinations, reply-to
            addresses, subject and body charset metadata, and selected custom
            headers and regular or inline attachments. The total message size is
            limited to 40 MiB.
          </li>
          <li>
            ACS Email supports API versions <code>2023-03-01</code>,{' '}
            <code>2023-03-31</code>, and <code>2025-09-01</code>, up to 50
            combined to/cc/bcc recipients, plain or HTML content, and base64
            regular or inline attachments up to 10 MB. Operation IDs and
            five-minute repeatability are supported.
          </li>
        </ul>
        <p>
          SMTP AUTH, STARTTLS, relay and delivery, SES raw and template content,
          SendGrid templates and scheduling, and ACS delivery events are outside
          the supported scope. The provider-specific limits and rejected
          features are listed in the{' '}
          <a href="docs/compatibility/">compatibility matrix</a>.
        </p>
      </DocSection>

      <DocSection title="Request and capture limits">
        <p>
          <code>SQRZL_MAX_REQUEST_BYTES</code> defaults to 128 MiB per HTTP
          request body or SMTP <code>DATA</code> payload. Separately, each
          capture has a separate 64 MiB general materialization budget. SES and
          Azure Email attachment-bearing captures stage recipient copies
          sequentially, with provider-specific message size limits.
        </p>
        <p>
          Oversized HTTP requests receive a provider-shaped <code>413</code>;
          SMTP returns <code>552</code>. Rejected requests do not leave partial
          mailbox captures. See <a href="docs/configuration/">Configuration</a>{' '}
          for the request-body limit.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

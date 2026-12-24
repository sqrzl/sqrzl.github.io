import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';

export default function ConfigurationDocsFeature() {
  return (
    <DocsLayout
      current="configuration"
      title="Configuration"
      description="Configure authentication, storage, ports, and request limits in Docker Compose."
    >
      <DocSection title="Authentication">
        <p>
          The repository’s Compose file sets the local credentials for provider
          requests and admin sign-in to <code>admin</code> and{' '}
          <code>sqrzl-secret</code>. Change these values before sharing a local
          environment.
        </p>
        <p>
          For an open development instance, remove{' '}
          <code>SQRZL_ACCESS_KEY_ID</code> and{' '}
          <code>SQRZL_SECRET_ACCESS_KEY</code> from the service environment. Set
          both generic values or neither; an incomplete pair fails startup.
          Provider-specific credentials can still require authentication for
          their adapter when the generic pair is absent.
        </p>
        <p>
          Set <code>SQRZL_ADMIN_AUTH_DISABLED=true</code> to leave the UI and
          admin API open while keeping provider API authentication enabled.
        </p>
        <p>
          Health lists the providers whose authentication is enforced. MCP uses
          the same listener and accepts token-free local clients by default.
          Configure <a href="docs/mcp/">MCP OAuth</a> separately when needed.
        </p>
      </DocSection>

      <DocSection title="Common settings">
        <table>
          <thead>
            <tr>
              <th>Variable</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>SQRZL_BLOBS_PATH</code>
              </td>
              <td>
                Storage root. Use <code>/app/blobs</code> with the Compose
                volume.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_MAX_REQUEST_BYTES</code>
              </td>
              <td>
                Maximum size for one HTTP request body or SMTP DATA payload;
                default is 128 MiB.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_BUCKET_LIST</code>
              </td>
              <td>Comma-separated buckets created at startup.</td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_S3_PATH_STYLE_ONLY</code>
              </td>
              <td>
                Set to <code>true</code> to take the S3 bucket from the URL path
                for every host. Use with an SDK configured for path-style
                addressing.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_BUCKET_CORS_ORIGINS</code>
              </td>
              <td>
                Comma-separated browser origins for startup buckets without CORS
                rules. Allows GET, PUT, HEAD and all request headers, and
                exposes <code>ETag</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_LIFECYCLE_HOURS</code>
              </td>
              <td>
                Time between bucket lifecycle passes in hours. Defaults to{' '}
                <code>1</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_LOG_FORMAT</code>
              </td>
              <td>
                <code>text</code> or <code>json</code>; default is{' '}
                <code>text</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_API_PORT</code>
              </td>
              <td>
                Storage API listener; default is <code>9000</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_UI_PORT</code>
              </td>
              <td>
                Admin UI listener; default is <code>9001</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_SMTP_PORT</code>
              </td>
              <td>
                SMTP capture listener; default is <code>2525</code>.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Docker port mappings are written <code>HOST:CONTAINER</code>. To use
          host port <code>19000</code> for the API, map <code>19000:9000</code>{' '}
          and keep the container port unchanged.
        </p>
      </DocSection>

      <DocSection title="Concurrency and shutdown">
        <p>
          Shared connection, request, encoded-byte, MCP-session and
          SMTP-recipient limits are documented in{' '}
          <a href="docs/runtime/">Runtime and diagnostics</a>, together with
          graceful shutdown, readiness and metrics. Invalid admission limits
          fail startup before storage is created.
        </p>
      </DocSection>
      <DocSection title="Vault settings">
        <table>
          <thead>
            <tr>
              <th>Variable</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>SQRZL_VAULT_KEY</code>
              </td>
              <td>
                Base64-encoded 32-byte key for persisted vault state. Reuse it
                with the same volume.
              </td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_AZURE_VAULT_TOKEN</code>
              </td>
              <td>Local Azure Key Vault bearer token.</td>
            </tr>
            <tr>
              <td>
                <code>SQRZL_GOOGLE_KMS_TOKEN</code>
              </td>
              <td>Local Google Cloud KMS bearer token.</td>
            </tr>
          </tbody>
        </table>
        <p>
          See <a href="docs/vault/">Keys and secrets</a> for connection and
          persistence details.
        </p>
      </DocSection>
      <DocSection title="Provider settings">
        <table>
          <thead>
            <tr>
              <th>Variable</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>AZURE_ACCOUNT</code>
              </td>
              <td>
                Azure storage account override; configure with
                AZURE_ACCOUNT_KEY.
              </td>
            </tr>
            <tr>
              <td>
                <code>AZURE_ACCOUNT_KEY</code>
              </td>
              <td>Azure storage account key; configure with AZURE_ACCOUNT.</td>
            </tr>
            <tr>
              <td>
                <code>AZURE_ENCRYPTION_SCOPES</code>
              </td>
              <td>
                Comma-separated local scope names that Azure Blob writes and SAS
                scope fields may reference.
              </td>
            </tr>
            <tr>
              <td>
                <code>GCS_HMAC_ACCESS_ID</code>
              </td>
              <td>GCS HMAC access ID; configure with GCS_HMAC_SECRET.</td>
            </tr>
            <tr>
              <td>
                <code>GCS_HMAC_SECRET</code>
              </td>
              <td>GCS HMAC secret; configure with GCS_HMAC_ACCESS_ID.</td>
            </tr>
            <tr>
              <td>
                <code>OCI_TENANCY_OCID</code>
              </td>
              <td>
                OCI tenancy OCID; configure all four OCI signing variables
                together.
              </td>
            </tr>
            <tr>
              <td>
                <code>OCI_USER_OCID</code>
              </td>
              <td>OCI user OCID for request signing.</td>
            </tr>
            <tr>
              <td>
                <code>OCI_KEY_FINGERPRINT</code>
              </td>
              <td>OCI signing key fingerprint.</td>
            </tr>
            <tr>
              <td>
                <code>OCI_PUBLIC_KEY_PATH</code>
              </td>
              <td>Path to the OCI signing public key.</td>
            </tr>
            <tr>
              <td>
                <code>SENDGRID_API_KEY</code>
              </td>
              <td>SendGrid API key.</td>
            </tr>
            <tr>
              <td>
                <code>TWILIO_ACCOUNT_SID</code>
              </td>
              <td>Twilio account SID; configure with TWILIO_AUTH_TOKEN.</td>
            </tr>
            <tr>
              <td>
                <code>TWILIO_AUTH_TOKEN</code>
              </td>
              <td>
                Twilio authentication token; configure with TWILIO_ACCOUNT_SID.
              </td>
            </tr>
            <tr>
              <td>
                <code>TWILIO_API_KEY_SID</code>
              </td>
              <td>
                Optional Twilio API key SID; configure with
                TWILIO_API_KEY_SECRET.
              </td>
            </tr>
            <tr>
              <td>
                <code>TWILIO_API_KEY_SECRET</code>
              </td>
              <td>
                Optional Twilio API key secret; configure with
                TWILIO_API_KEY_SID.
              </td>
            </tr>
            <tr>
              <td>
                <code>ACS_CONNECTION_STRING</code>
              </td>
              <td>
                Azure Communication Services connection string for email and
                SMS.
              </td>
            </tr>
            <tr>
              <td>
                <code>SES_CONFIGURATION_SETS</code>
              </td>
              <td>SES configuration-set restrictions.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Vendor settings use provider prefixes; <code>SQRZL_*</code> names
          configure the emulator and its local policy. The{' '}
          <a href="https://github.com/sqrzl/sqrzl-emulator/blob/main/README.md#configuration">
            full environment reference
          </a>{' '}
          includes lifecycle, signing and callback controls.
        </p>
        <p>
          Provider credential pairs must be configured together. See{' '}
          <a href="docs/s3/">S3</a>, <a href="docs/azure-blob/">Azure</a>,{' '}
          <a href="docs/gcs/">GCS</a>, or <a href="docs/oci/">OCI</a> for client
          setup.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

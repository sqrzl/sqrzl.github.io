import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function AzureBlobDocsFeature() {
  return (
    <DocsLayout
      current="azure-blob"
      title="Connect Azure Blob Storage"
      description="Configure the local account URL and upload a blob with the Azure SDK."
    >
      <DocSection title="Connection settings">
        <dl class="settings-list">
          <div>
            <dt>Account URL</dt>
            <dd>
              <code>http://localhost:9000/devstoreaccount1</code>
            </dd>
          </div>
          <div>
            <dt>Container</dt>
            <dd>Use a valid Azure container name.</dd>
          </div>
          <div>
            <dt>Authentication</dt>
            <dd>
              Shared Key or SAS when configured; anonymous access when auth is
              disabled.
            </dd>
          </div>
        </dl>
        <p>
          The default Compose credentials enable authentication. This anonymous
          example expects an open local instance. See{' '}
          <a href="docs/configuration/">Configuration</a> to turn off
          authentication or set provider credentials.
        </p>
      </DocSection>

      <DocSection title="Python example">
        <CodeBlock
          code={
            'from azure.storage.blob import BlobServiceClient\n\nservice = BlobServiceClient(\n    account_url="http://localhost:9000/devstoreaccount1",\n    credential=None,\n)\ncontainer = service.create_container("example-container")\ncontainer.upload_blob("hello.txt", b"hello")'
          }
        />
      </DocSection>

      <DocSection title="Account credentials">
        <p>
          Set <code>AZURE_ACCOUNT</code> and <code>AZURE_ACCOUNT_KEY</code>{' '}
          together to use Azure-specific credentials. If they are unset, Sqrzl
          can use the generic <code>SQRZL_ACCESS_KEY_ID</code> and{' '}
          <code>SQRZL_SECRET_ACCESS_KEY</code> values.
        </p>
        <p>
          Supported operations and limits are listed in the{' '}
          <a href="docs/compatibility/">compatibility matrix</a>.
        </p>
      </DocSection>
      <DocSection title="Blob types and data protection">
        <p>
          Test selected block, append, and page blob operations, blob and
          container leases, snapshots, versions, and immutability. Create a
          container with <code>x-sqrzl-azure-versioning-enabled: true</code> or{' '}
          <code>x-sqrzl-azure-soft-delete-days</code> for local history tests.
          Use <code>versionid</code> to select a version.
        </p>
        <p>
          <code>AZURE_ENCRYPTION_SCOPES</code> declares scope names for writes
          and the SAS <code>ses</code> field. Server-side copy supports the
          selected same-account synchronous flow. The user-delegation key
          endpoint accepts a local token matching <code>AZURE_ACCOUNT_KEY</code>
          and can issue a key for signing delegation SAS requests.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';

export default function OciDocsFeature() {
  return (
    <DocsLayout
      current="oci"
      title="Connect OCI Object Storage"
      description="Set the local endpoint and namespace, then configure request signing for your OCI client."
    >
      <DocSection title="Connection settings">
        <dl class="settings-list">
          <div>
            <dt>Endpoint</dt>
            <dd>
              <code>http://localhost:9000</code>
            </dd>
          </div>
          <div>
            <dt>Namespace</dt>
            <dd>
              <code>sqrzl-emulator</code>
            </dd>
          </div>
          <div>
            <dt>Bucket path</dt>
            <dd>
              <code>/n/sqrzl-emulator/b/&lt;bucket&gt;/...</code>
            </dd>
          </div>
          <div>
            <dt>Signing</dt>
            <dd>
              OCI native RSA-SHA256 request signing when authentication is
              configured.
            </dd>
          </div>
        </dl>
      </DocSection>

      <DocSection title="Configure OCI authentication">
        <p>
          Set all four variables together: <code>OCI_TENANCY_OCID</code>,{' '}
          <code>OCI_USER_OCID</code>, <code>OCI_KEY_FINGERPRINT</code>, and{' '}
          <code>OCI_PUBLIC_KEY_PATH</code>. The public key path must be readable
          inside the emulator container.
        </p>
        <p>
          For local clients, set the endpoint to{' '}
          <code>http://localhost:9000</code> and use namespace{' '}
          <code>sqrzl-emulator</code>. Check the{' '}
          <a href="docs/compatibility/">compatibility matrix</a> for supported
          Object Storage calls.
        </p>
      </DocSection>
      <DocSection title="Object workflows">
        <p>
          The OCI adapter supports selected namespace discovery, bucket and
          object CRUD, metadata, range reads, pagination, multipart uploads,
          pre-authenticated requests, and archive-tier workflows. Bucket tiers
          are Standard and Archive. Objects can also use InfrequentAccess.
        </p>
        <p>
          Use the <a href="docs/compatibility/">operation matrix</a> for the
          accepted PAR and multipart request variants.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

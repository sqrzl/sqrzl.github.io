import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function VaultDocsFeature() {
  return (
    <DocsLayout
      current="vault"
      title="Keys and secrets"
      description="Connect local clients to the AWS KMS, AWS Secrets Manager, Azure Key Vault, and Google Cloud KMS emulators."
    >
      <DocSection title="Provider endpoints and operations">
        <p>
          Vault requests use the provider listener at{' '}
          <code>http://localhost:9000</code>.
        </p>
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Supported operations</th>
              <th>Request selector</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">AWS KMS</th>
              <td data-label="Supported operations">
                <code>CreateKey</code>, <code>DescribeKey</code>,{' '}
                <code>Encrypt</code>, <code>Decrypt</code>,{' '}
                <code>GenerateDataKey</code>, and{' '}
                <code>GenerateDataKeyWithoutPlaintext</code> for symmetric keys.
              </td>
              <td data-label="Request selector">
                <code>X-Amz-Target: TrentService.&lt;operation&gt;</code>
              </td>
            </tr>
            <tr>
              <th scope="row">AWS Secrets Manager</th>
              <td data-label="Supported operations">
                <code>CreateSecret</code>, <code>PutSecretValue</code>,{' '}
                <code>GetSecretValue</code>, and <code>DescribeSecret</code> for
                string and binary secrets. Reads can select a version ID or a
                staging label such as <code>AWSCURRENT</code> or{' '}
                <code>AWSPREVIOUS</code>.
              </td>
              <td data-label="Request selector">
                <code>X-Amz-Target: secretsmanager.&lt;operation&gt;</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Azure Key Vault</th>
              <td data-label="Supported operations">
                Set and get versioned secrets. Create and get RSA key versions.
                Encrypt, decrypt, wrap, and unwrap with <code>RSA-OAEP</code> or{' '}
                <code>RSA-OAEP-256</code>.
              </td>
              <td data-label="Request selector">
                Use the Azure SDK host and routes. For raw loopback HTTP, send{' '}
                <code>X-Sqrzl-Vault: azure-key-vault</code>.
              </td>
            </tr>
            <tr>
              <th scope="row">Google Cloud KMS</th>
              <td data-label="Supported operations">
                Create and get key rings and symmetric keys. Get the initial key
                version. Encrypt and decrypt with optional authenticated data
                and CRC32C.
              </td>
              <td data-label="Request selector">
                Use the HTTP/JSON transport. For raw loopback HTTP, send{' '}
                <code>X-Sqrzl-Vault: google-kms</code>.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Use the AWS SDK endpoint override with the emulator’s SigV4
          credentials. For example, these CLI commands create and read a local
          fixture secret on an open instance.
        </p>
        <CodeBlock
          code={`export AWS_ACCESS_KEY_ID=local AWS_SECRET_ACCESS_KEY=local AWS_DEFAULT_REGION=us-east-1
aws --endpoint-url http://localhost:9000 secretsmanager create-secret --name demo --secret-string fixture
aws --endpoint-url http://localhost:9000 secretsmanager get-secret-value --secret-id demo`}
        />
        <p>
          Azure and Google can use fixture bearer tokens from{' '}
          <code>SQRZL_AZURE_VAULT_TOKEN</code> and{' '}
          <code>SQRZL_GOOGLE_KMS_TOKEN</code>. Configure the corresponding token
          when generic provider authentication is on. With both modes off, the
          adapter accepts open requests. Azure SDKs that require HTTPS can use a
          local TLS proxy.
        </p>
      </DocSection>

      <DocSection title="Keep vault data across restarts">
        <p>
          Vault state is in memory by default. Generate a 32-byte key once and
          supply the same base64 value as <code>SQRZL_VAULT_KEY</code> each time
          you attach the volume. Sqrzl stores an encrypted snapshot in{' '}
          <code>.sqrzl-vault</code> under <code>SQRZL_BLOBS_PATH</code>. A saved
          vault needs its original key to reopen.
        </p>
        <CodeBlock code={`openssl rand -base64 32`} />
        <p>
          AWS and Google ciphertexts use an emulator-specific AES-256-GCM
          format. Azure returns the public part of a created RSA key as a JWK.
          See the{' '}
          <a href="https://github.com/sqrzl/sqrzl-emulator/blob/main/docs/vault.md">
            vault protocol reference
          </a>{' '}
          for the supported request shapes and persistence details.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

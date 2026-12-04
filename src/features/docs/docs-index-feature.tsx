import { DocsLayout } from '../../components/docs-layout';
import { GuideList } from '../../components/guide-list';

const guides = [
  {
    href: 'docs/runtime/',
    title: 'Runtime and diagnostics',
    description:
      'Set admission budgets, drain active work and inspect readiness.',
  },
  {
    href: 'docs/quick-start/',
    title: 'Quickstart',
    description:
      'Pull the published Docker image and check that Sqrzl is ready.',
  },
  {
    href: 'docs/admin/',
    title: 'Admin UI and HTTP API',
    description:
      'Manage buckets, inspect captures, and set up local tests over HTTP.',
  },
  {
    href: 'docs/mcp/',
    title: 'Connect an MCP client',
    description:
      'Connect over Streamable HTTP and configure tools, resources, and OAuth.',
  },
  {
    href: 'docs/s3/',
    title: 'Connect an S3 client',
    description: 'Use the S3 endpoint, credentials, and a boto3 example.',
  },
  {
    href: 'docs/azure-blob/',
    title: 'Connect Azure Blob Storage',
    description: 'Configure the account URL and connect with the Azure SDK.',
  },
  {
    href: 'docs/gcs/',
    title: 'Connect Google Cloud Storage',
    description: 'Use the JSON API endpoint with anonymous local credentials.',
  },
  {
    href: 'docs/oci/',
    title: 'Connect OCI Object Storage',
    description:
      'Set the endpoint, namespace, and optional request-signing identity.',
  },
  {
    href: 'docs/vault/',
    title: 'Keys and secrets',
    description:
      'Use local AWS KMS, Secrets Manager, Azure Key Vault, and Google Cloud KMS.',
  },
  {
    href: 'docs/configuration/',
    title: 'Configuration',
    description: 'Set authentication, ports, storage path, and request limits.',
  },
  {
    href: 'docs/persistence/',
    title: 'Data and reset',
    description:
      'Keep emulator data between runs or remove a disposable volume.',
  },
  {
    href: 'docs/email/',
    title: 'Email',
    description:
      'Connect SMTP, SendGrid, SES, or Azure Communication Services Email.',
  },
  {
    href: 'docs/sms/',
    title: 'SMS and MMS',
    description:
      'Connect a text provider and simulate inbound messages and delivery.',
  },
  {
    href: 'docs/compatibility/',
    title: 'Compatibility',
    description:
      'Check the supported operation matrix before relying on a provider feature.',
  },
];

export default function DocsIndexFeature() {
  return (
    <DocsLayout
      title="Sqrzl documentation"
      description="Start the emulator, connect a client, and configure the parts you need."
    >
      <GuideList guides={guides} />
    </DocsLayout>
  );
}

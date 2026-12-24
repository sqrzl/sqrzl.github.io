type Guide = {
  readonly key: string;
  readonly label: string;
  readonly href: string;
  readonly description: string;
};

export const guideGroups: readonly {
  readonly title: string;
  readonly pages: readonly Guide[];
}[] = [
  {
    title: 'Getting started',
    pages: [
      {
        key: 'quick-start',
        label: 'Quickstart',
        href: 'docs/quick-start/',
        description:
          'Run the Docker image and check that the services are ready.',
      },
      {
        key: 'configuration',
        label: 'Configuration',
        href: 'docs/configuration/',
        description:
          'Set authentication, ports, storage path, and request limits.',
      },
    ],
  },
  {
    title: 'Local services',
    pages: [
      {
        key: 'admin',
        label: 'Admin UI and HTTP API',
        href: 'docs/admin/',
        description:
          'Manage buckets, inspect captures, and set up local tests over HTTP.',
      },
      {
        key: 'mcp',
        label: 'Model Context Protocol',
        href: 'docs/mcp/',
        description:
          'Connect a client over Streamable HTTP and configure OAuth.',
      },
      {
        key: 'vault',
        label: 'Keys and secrets',
        href: 'docs/vault/',
        description:
          'Use local AWS KMS, Secrets Manager, Azure Key Vault, and Google Cloud KMS.',
      },
    ],
  },
  {
    title: 'Storage APIs',
    pages: [
      {
        key: 's3',
        label: 'Amazon S3',
        href: 'docs/s3/',
        description: 'Configure an S3 client and upload an object with boto3.',
      },
      {
        key: 'azure-blob',
        label: 'Azure Blob Storage',
        href: 'docs/azure-blob/',
        description:
          'Configure the account URL and connect with the Azure SDK.',
      },
      {
        key: 'gcs',
        label: 'Google Cloud Storage',
        href: 'docs/gcs/',
        description:
          'Use the JSON API endpoint with anonymous local credentials.',
      },
      {
        key: 'oci',
        label: 'OCI Object Storage',
        href: 'docs/oci/',
        description:
          'Set the endpoint, namespace, and optional request-signing identity.',
      },
    ],
  },
  {
    title: 'Email and SMS',
    pages: [
      {
        key: 'email',
        label: 'Email',
        href: 'docs/email/',
        description: 'Capture mail from SMTP, SendGrid, Amazon SES, or Azure.',
      },
      {
        key: 'sms',
        label: 'SMS and MMS',
        href: 'docs/sms/',
        description:
          'Connect a text provider and simulate inbound messages and delivery.',
      },
    ],
  },
  {
    title: 'Operations and support',
    pages: [
      {
        key: 'persistence',
        label: 'Data and reset',
        href: 'docs/persistence/',
        description: 'Back up local data and reset a disposable volume.',
      },
      {
        key: 'runtime',
        label: 'Runtime and diagnostics',
        href: 'docs/runtime/',
        description:
          'Set request limits, inspect readiness, and stop Sqrzl gracefully.',
      },
      {
        key: 'compatibility',
        label: 'Compatibility',
        href: 'docs/compatibility/',
        description: 'Check which operations each provider supports.',
      },
    ],
  },
];

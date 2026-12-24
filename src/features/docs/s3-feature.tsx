import { DocSection } from '../../components/doc-section';
import { DocsLayout } from '../../components/docs-layout';
import { CodeBlock } from '../../components/ui/code-block';

export default function S3DocsFeature() {
  return (
    <DocsLayout
      current="s3"
      title="Connect an S3 client"
      description="Point an S3-compatible SDK at Sqrzl's local API endpoint."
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
            <dt>Region</dt>
            <dd>
              <code>us-east-1</code>
            </dd>
          </div>
          <div>
            <dt>Signature</dt>
            <dd>AWS Signature Version 4</dd>
          </div>
          <div>
            <dt>Addressing</dt>
            <dd>Path style</dd>
          </div>
        </dl>
        <p>
          With the default Compose authentication, use <code>admin</code> and{' '}
          <code>sqrzl-secret</code> as the access key and secret. If
          authentication is disabled, SDK placeholder credentials are accepted.
        </p>
      </DocSection>

      <DocSection title="Share presigned URLs with a browser">
        <p>
          Configure the SDK to use path-style S3 addressing and the same URL the
          browser will use, for example <code>http://s3.localhost:19090</code>.
          The signature includes the host and port. Make the name resolve from
          your application container as well, for example with Docker Compose{' '}
          <code>extra_hosts: ["s3.localhost:host-gateway"]</code> and a{' '}
          <code>19090:9000</code> port mapping.
        </p>
        <CodeBlock
          code={`SQRZL_S3_PATH_STYLE_ONLY=true
SQRZL_BUCKET_LIST=uploads
SQRZL_BUCKET_CORS_ORIGINS=http://localhost:5173`}
        />
        <p>
          For specific CORS rules, use <code>GET</code>, <code>PUT</code>, or{' '}
          <code>DELETE /admin/v1/buckets/uploads/cors</code> on the admin
          listener (port 9001 by default). Send a JSON object with a{' '}
          <code>rules</code> array when replacing the rules.
        </p>
        <CodeBlock
          code={`{
  "rules": [{
    "allowed_origins": ["http://localhost:5173"],
    "allowed_methods": ["GET", "PUT", "HEAD"],
    "allowed_headers": ["*"],
    "expose_headers": ["ETag"],
    "max_age_seconds": 300
  }]
}`}
        />
        <p>
          Both the admin and S3 APIs read and write the same bucket CORS
          configuration.
        </p>
      </DocSection>

      <DocSection title="Python example">
        <p>Install boto3, then create a bucket and write an object:</p>
        <CodeBlock
          code={
            'import boto3\nfrom botocore.config import Config\n\ns3 = boto3.client(\n    "s3",\n    endpoint_url="http://localhost:9000",\n    aws_access_key_id="admin",\n    aws_secret_access_key="sqrzl-secret",\n    region_name="us-east-1",\n    config=Config(signature_version="s3v4", s3={"addressing_style": "path"}),\n)\n\ns3.create_bucket(Bucket="example-bucket")\ns3.put_object(Bucket="example-bucket", Key="hello.txt", Body=b"hello")'
          }
        />
      </DocSection>

      <DocSection title="Large uploads">
        <p>
          Sqrzl supports S3 multipart upload within the documented compatibility
          limits. The default request body limit is 128 MiB per request, so use
          parts below that size or raise <code>SQRZL_MAX_REQUEST_BYTES</code>.
        </p>
        <p>
          Check the <a href="docs/compatibility/">compatibility matrix</a> for
          supported S3 operations.
        </p>
      </DocSection>
      <DocSection title="Checksums and full-object reads">
        <p>
          Direct PUT accepts selected native checksums. Default boto3 multipart
          part checksums are explicitly unsupported and return{' '}
          <code>501 NotImplemented</code>. For the ordinary multipart workflow,
          select <code>request_checksum_calculation="when_required"</code> in
          the botocore configuration; this is an explicit opt-out from
          additional-checksum defaults.
        </p>
        <p>
          Full GET and copy have a local 64 MiB materialization bound. Larger
          full requests return <code>501</code> before payload reads. Large
          streamed writes, metadata-only HEAD and bounded ranges are separate
          supported paths. A measured 1 GiB multipart upload does not imply an
          unbounded full GET.
        </p>
      </DocSection>
      <DocSection title="Bucket and object behavior">
        <p>
          The S3 adapter supports selected bucket and object CRUD, listing and
          versions, ACLs, policies, tags, lifecycle, CORS, website hosting,
          Requester Pays, multipart uploads, and Object Lock. Both path-style
          and virtual-hosted addressing are available.
        </p>
        <p>
          Use <code>x-amz-bucket-object-lock-enabled: true</code> when creating
          a bucket for retention and legal-hold tests. It enables versioning in
          that bucket. The selected Object Lock writes require a valid{' '}
          <code>Content-MD5</code> header. Server-side encryption headers model
          selected S3 request contracts.
        </p>
      </DocSection>
    </DocsLayout>
  );
}

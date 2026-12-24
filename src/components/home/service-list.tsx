import {
  DatabaseIcon,
  KeyRoundIcon,
  MailIcon,
  MessageSquareTextIcon,
} from '@askrjs/lucide';

import { Section } from '../ui/section';

export function ServiceList() {
  return (
    <Section className="home-section" ariaLabelledBy="services-heading">
      <h2 id="services-heading">What Sqrzl emulates</h2>
      <div class="service-list">
        <div>
          <h3>
            <DatabaseIcon size={20} aria-hidden="true" />
            Object storage
          </h3>
          <p>
            <a href="docs/s3/">Amazon S3</a>,{' '}
            <a href="docs/azure-blob/">Azure Blob Storage</a>,{' '}
            <a href="docs/gcs/">Google Cloud Storage</a>, and{' '}
            <a href="docs/oci/">OCI Object Storage</a>.
          </p>
        </div>
        <div>
          <h3>
            <MailIcon size={20} aria-hidden="true" />
            <a href="docs/email/">Email</a>
          </h3>
          <p>
            SMTP capture, SendGrid, Amazon SES, and Azure Communication
            Services.
          </p>
        </div>
        <div>
          <h3>
            <MessageSquareTextIcon size={20} aria-hidden="true" />
            <a href="docs/sms/">SMS and MMS</a>
          </h3>
          <p>Twilio, Amazon SNS, AWS End User Messaging, and Azure SMS.</p>
        </div>
        <div>
          <h3>
            <KeyRoundIcon size={20} aria-hidden="true" />
            <a href="docs/vault/">Keys and secrets</a>
          </h3>
          <p>
            AWS KMS, Secrets Manager, Azure Key Vault, and Google Cloud KMS.
          </p>
        </div>
      </div>
    </Section>
  );
}

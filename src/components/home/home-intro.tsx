import { ArrowRightIcon } from '@askrjs/lucide';
import { Image, image } from '@askrjs/vite/image';

import { ButtonLink } from '../ui/button-link';
import { Section } from '../ui/section';

const servers = image(
  new URL('../../assets/sqrzl-servers.png', import.meta.url),
  {
    widths: [360, 720, 1080],
  }
);

export function HomeIntro() {
  return (
    <Section className="home-intro">
      <div>
        <h1>Run your cloud services locally.</h1>
        <p class="home-lead">
          Run Sqrzl in Docker and point your existing clients at local
          endpoints. Test storage, email, messaging, and secrets on your machine
          or in CI.
        </p>
        <p class="home-actions">
          <ButtonLink href="docs/quick-start/">
            Start the emulator
            <ArrowRightIcon size={16} aria-hidden="true" />
          </ButtonLink>{' '}
          <ButtonLink href="docs/" variant="link">
            Read the documentation
          </ButtonLink>
        </p>
      </div>
      <Image
        image={servers}
        class="home-illustration"
        sizes="(max-width: 820px) 288px, (max-width: 1168px) 44vw, 500px"
        alt=""
      />
    </Section>
  );
}

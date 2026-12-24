import { ButtonLink } from './ui/button-link';
import { Section } from './ui/section';

export function NotFoundContent() {
  return (
    <Section className="not-found-page page-container">
      <h1>Page not found</h1>
      <p>
        The address may have changed. Find the guide you need in the
        documentation.
      </p>
      <p class="home-actions">
        <ButtonLink href="docs/">Browse documentation</ButtonLink>{' '}
        <ButtonLink href="./" variant="link">
          Return home
        </ButtonLink>
      </p>
    </Section>
  );
}

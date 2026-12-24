import { Section } from '../ui/section';

export function CompatibilityNote() {
  return (
    <Section className="home-note" ariaLabel="Project status">
      <p>
        Sqrzl is designed for development and CI. Check the{' '}
        <a href="docs/compatibility/">compatibility guide</a> for the operations
        each provider supports.
      </p>
    </Section>
  );
}

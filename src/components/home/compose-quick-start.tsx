import { CodeBlock } from '../ui/code-block';
import { Section } from '../ui/section';

export function ComposeQuickStart() {
  return (
    <Section
      className="home-section start-section"
      ariaLabelledBy="start-heading"
    >
      <h2 id="start-heading">Pull the Docker image</h2>
      <CodeBlock code="docker pull ghcr.io/sqrzl/sqrzl:latest" />
      <p>
        Follow the <a href="docs/quick-start/">quickstart</a> to run the
        container, keep data between restarts, and check the local endpoints.
      </p>
    </Section>
  );
}

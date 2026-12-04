import { CodeBlock } from '../ui/code-block';
import { Section } from '../ui/section';

export function ComposeQuickStart() {
  return (
    <Section
      className="home-section start-section"
      ariaLabelledBy="start-heading"
    >
      <div>
        <h2 id="start-heading">Start the emulator</h2>
        <p>Pull the published Docker image.</p>
      </div>
      <CodeBlock code="docker pull ghcr.io/sqrzl/sqrzl:latest" />
      <p>
        The <a href="docs/quick-start/">quickstart</a> shows how to run the
        image, keep data between restarts, and connect the provider APIs, admin
        UI, and MCP.
      </p>
    </Section>
  );
}

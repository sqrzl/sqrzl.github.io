import { CopyButton } from '@askrjs/themes/components';

export function CodeBlock({ code }: { readonly code: string }) {
  return (
    <div class="code-block">
      <pre tabIndex={0} aria-label="Code example">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} label="Copy code" title="Copy code" />
    </div>
  );
}

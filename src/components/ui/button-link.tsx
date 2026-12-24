import { Button } from '@askrjs/themes/button';

type ButtonLinkProps = {
  readonly href: string;
  readonly variant?: 'primary' | 'link';
  readonly children?: unknown;
};

export function ButtonLink({
  href,
  variant = 'primary',
  children,
}: ButtonLinkProps) {
  return (
    <Button asChild variant={variant}>
      <a class="home-button" href={href}>
        {children}
      </a>
    </Button>
  );
}

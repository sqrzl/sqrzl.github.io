import { Section as ThemeSection } from '@askrjs/themes/section';

type SectionProps = {
  readonly className?: string;
  readonly ariaLabel?: string;
  readonly ariaLabelledBy?: string;
  readonly children?: unknown;
};

export function Section({
  className,
  ariaLabel,
  ariaLabelledBy,
  children,
}: SectionProps) {
  return (
    <ThemeSection
      className={className}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      gap="0"
      paddingY="0"
    >
      {children}
    </ThemeSection>
  );
}

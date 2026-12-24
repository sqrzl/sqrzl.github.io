import { For } from '@askrjs/askr/control';
import { PanelLeftOpenIcon, XIcon } from '@askrjs/lucide';
import { Aside } from '@askrjs/themes/components';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
} from '@askrjs/themes/sheet';

import { guideGroups } from './docs-navigation';
import { Section } from './ui/section';

function DocsNavigation({ current }: { readonly current?: string }) {
  return (
    <>
      <a
        class="docs-home-link"
        href="docs/"
        aria-current={current === undefined ? 'page' : undefined}
      >
        All documentation
      </a>
      <For each={guideGroups} by={(section) => section.title}>
        {(section) => (
          <Section className="docs-nav-section">
            <h2>{section.title}</h2>
            <ul>
              <For each={section.pages} by={(page) => page.key}>
                {(page) => (
                  <li>
                    <a
                      href={page.href}
                      aria-current={current === page.key ? 'page' : undefined}
                    >
                      {page.label}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </Section>
        )}
      </For>
    </>
  );
}

export function DocsSidebar({ current }: { readonly current?: string }) {
  return (
    <Aside className="docs-sidebar" aria-label="Documentation">
      <nav class="docs-desktop-navigation" aria-label="Documentation pages">
        <DocsNavigation current={current} />
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <button class="docs-drawer-trigger" type="button">
            <PanelLeftOpenIcon size={18} aria-hidden="true" />
            <span>Browse documentation</span>
          </button>
        </SheetTrigger>
        <SheetPortal>
          <SheetOverlay class="docs-drawer-overlay" />
          <SheetContent side="left" class="docs-drawer">
            <SheetHeader class="docs-drawer-header">
              <SheetTitle>Documentation</SheetTitle>
              <SheetClose asChild>
                <button
                  class="docs-drawer-close"
                  type="button"
                  aria-label="Close documentation menu"
                >
                  <XIcon size={20} aria-hidden="true" />
                </button>
              </SheetClose>
            </SheetHeader>
            <nav
              class="docs-mobile-navigation"
              aria-label="Documentation pages"
            >
              <DocsNavigation current={current} />
            </nav>
          </SheetContent>
        </SheetPortal>
      </Sheet>
    </Aside>
  );
}

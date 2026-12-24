import { For } from '@askrjs/askr/control';
import { ArrowRightIcon } from '@askrjs/lucide';

import { guideGroups } from './docs-navigation';

export function GuideList() {
  return (
    <For each={guideGroups} by={(group) => group.title}>
      {(group) => (
        <section class="guide-group">
          <h2>{group.title}</h2>
          <ul class="guide-list">
            <For each={group.pages} by={(guide) => guide.key}>
              {(guide) => (
                <li>
                  <a href={guide.href}>
                    <h3>{guide.label}</h3>
                    <p>{guide.description}</p>
                    <ArrowRightIcon size={18} aria-hidden="true" />
                  </a>
                </li>
              )}
            </For>
          </ul>
        </section>
      )}
    </For>
  );
}

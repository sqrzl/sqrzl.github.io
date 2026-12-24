import { Main } from '@askrjs/themes/components';

import { SiteFooter } from './components/site-footer';
import { SiteHeader } from './components/site-header';

export default function App({ children }: { readonly children?: unknown }) {
  return (
    <div class="site-shell">
      <SiteHeader />

      <Main id="content" tabIndex={-1} className="main-content">
        {children}
      </Main>

      <SiteFooter />
    </div>
  );
}

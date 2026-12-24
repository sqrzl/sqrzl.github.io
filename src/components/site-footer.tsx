import { GitHubLogo } from '@askrjs/logos';
import { Footer, FooterLink } from '@askrjs/themes/components';

export function SiteFooter() {
  return (
    <Footer className="site-footer">
      <div class="site-footer-inner page-container">
        <div class="site-footer-credit">
          <span>Sqrzl Emulator</span>
          <span aria-hidden="true">·</span>
          <FooterLink
            href="https://askrjs.com"
            target="_blank"
            rel="noreferrer"
          >
            Built with Askr
          </FooterLink>
        </div>
        <a
          class="nav-link"
          href="https://github.com/sqrzl/sqrzl-emulator"
          target="_blank"
          rel="noreferrer"
          aria-label="Sqrzl source code and releases on GitHub"
        >
          <GitHubLogo size={18} aria-hidden="true" />
          GitHub
        </a>
      </div>
    </Footer>
  );
}

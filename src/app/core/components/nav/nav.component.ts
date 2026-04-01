import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="nav-header" [class.scrolled]="scrolled()">
      <div class="container nav-inner">
        <a routerLink="/" class="nav-logo" aria-label="Captured Photography — Home">
          <span class="logo-text">Captured Photography</span>
        </a>

        <button
          class="nav-toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="main-nav"
          aria-label="Toggle navigation menu"
          (click)="toggleMenu()"
        >
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>

        <nav id="main-nav" [class.open]="menuOpen()" aria-label="Main navigation">
          <ul role="list">
            @for (link of links; track link.path) {
              <li>
                <a
                  [routerLink]="link.path"
                  routerLinkActive="active"
                  [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                  (click)="closeMenu()"
                >{{ link.label }}</a>
              </li>
            }
          </ul>
          <a routerLink="/booking" class="nav-cta" (click)="closeMenu()">Book a Session</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .nav-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      padding-block: 1.25rem;
      transition: background 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out);
    }

    .nav-header.scrolled {
      background: rgba(250, 247, 242, 0.95);
      backdrop-filter: blur(8px);
      box-shadow: 0 1px 0 var(--color-border);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
    }

    .nav-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .logo-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-text);
      letter-spacing: -0.02em;
    }

    nav ul {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 2rem;
      align-items: center;
    }

    nav a {
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--color-muted);
      transition: color 0.2s;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    nav a:hover,
    nav a.active {
      color: var(--color-text);
    }

    .nav-cta {
      display: inline-flex;
      align-items: center;
      padding: 0.625rem 1.5rem;
      background: var(--color-text);
      color: var(--color-bg) !important;
      font-size: var(--text-sm) !important;
      font-weight: 500 !important;
      letter-spacing: 0.04em !important;
      text-transform: uppercase !important;
      transition: background 0.2s, color 0.2s !important;
    }

    .nav-cta:hover {
      background: var(--color-accent) !important;
    }

    .nav-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.25rem;
    }

    .bar {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--color-text);
      transition: transform 0.3s var(--ease-out);
    }

    @media (max-width: 768px) {
      .nav-toggle { display: flex; }

      nav {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--color-bg);
        border-top: 1px solid var(--color-border);
        padding: 1.5rem var(--gutter);
        flex-direction: column;
        gap: 1.5rem;
      }

      nav.open { display: flex; }

      nav ul {
        flex-direction: column;
        align-items: flex-start;
        gap: 1.25rem;
      }

      .nav-cta { align-self: flex-start; }
    }
  `]
})
export class NavComponent {
  readonly links: NavLink[] = [
    { label: 'Work', path: '/portfolio' },
    { label: 'Services', path: '/services' },
    { label: 'Blog', path: '/blog' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.scrolled.set(window.scrollY > 40);
      }, { passive: true });
    }
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}

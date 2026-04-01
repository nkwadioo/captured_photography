import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer" role="contentinfo">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="logo-text">Captured Photography</span>
          <p>We are your memory-keepers. From graduation caps to wedding vows, baby bumps to birthday candles — one season, one smile, one milestone at a time.</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul role="list">
            <li><a routerLink="/portfolio">Work</a></li>
            <li><a routerLink="/services">Services</a></li>
            <li><a routerLink="/blog">Blog</a></li>
            <li><a routerLink="/booking">Book a Session</a></li>
            <li><a routerLink="/about">About</a></li>
            <li><a routerLink="/contact">Contact</a></li>
          </ul>
        </nav>

        <div class="footer-contact">
          <p>
            <a
              href="https://maps.google.com/?q=9613+Zone+17+Heights+Ga-Rankuwa+Pretoria+0208"
              target="_blank"
              rel="noopener"
              class="footer-address"
              aria-label="Open studio location in Google Maps"
            >
              9613, Zone 17 (Heights), Ga-Rankuwa, Pretoria, 0208 ↗
            </a>
          </p>
          <p>
            <a href="https://www.instagram.com/captured_photography.inst" target="_blank" rel="noopener">Instagram</a> ·
            <a href="https://www.facebook.com/profile.php?id=100064092038125" target="_blank" rel="noopener">Facebook</a> ·
            <a href="https://tiktok.com/@capturedphotography_sa" target="_blank" rel="noopener">TikTok</a>
          </p>
          <p>Available Mon – Sat, 8am – 6pm</p>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container">
          <p>&copy; 2026 Captured Photography. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background: var(--color-text);
      color: var(--color-bg);
      padding-top: 4rem;
      margin-top: 6rem;
    }

    .footer-inner {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 3rem;
      padding-bottom: 3rem;
      border-bottom: 1px solid rgba(250, 247, 242, 0.15);
    }

    .logo-text {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      display: block;
      margin-bottom: 0.75rem;
    }

    .footer-brand p {
      color: rgba(250, 247, 242, 0.6);
      font-size: var(--text-sm);
      line-height: 1.6;
      max-width: 22ch;
    }

    nav ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    nav a {
      font-size: var(--text-sm);
      color: rgba(250, 247, 242, 0.7);
      transition: color 0.2s;
    }

    nav a:hover { color: var(--color-bg); }

    .footer-contact p {
      font-size: var(--text-sm);
      color: rgba(250, 247, 242, 0.7);
      line-height: 1.8;
    }

    .footer-contact a {
      color: var(--color-taupe);
      transition: color 0.2s;
    }

    .footer-address {
      color: var(--color-taupe);
      font-size: var(--text-sm);
      line-height: 1.6;
      transition: color 0.2s;
    }

    .footer-contact a:hover,
    .footer-address:hover { color: var(--color-bg); }

    .footer-bottom {
      padding-block: 1.25rem;
    }

    .footer-bottom p {
      font-size: var(--text-xs);
      color: rgba(250, 247, 242, 0.4);
      text-align: center;
    }

    @media (max-width: 768px) {
      .footer-inner {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class FooterComponent {}

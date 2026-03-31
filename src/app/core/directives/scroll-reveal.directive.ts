import { Directive, ElementRef, OnInit, inject, input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  host: {}
})
export class ScrollRevealDirective implements OnInit {
  readonly delay = input<number>(0);

  private el = inject(ElementRef);

  ngOnInit(): void {
    const el = this.el.nativeElement as HTMLElement;
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s var(--ease-out) ${this.delay()}ms, transform 0.6s var(--ease-out) ${this.delay()}ms`;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'none';
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    obs.observe(el);
  }
}

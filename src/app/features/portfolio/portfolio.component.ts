import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  src: string;
  w: number;
  h: number;
}

const GALLERY: GalleryItem[] = [
  { id: 1,  category: 'outdoor',    title: 'Outdoor family session',      aspectRatio: 'landscape', src: 'work-mofenyi-main.jpg',  w: 4131, h: 3456 },
  { id: 2,  category: 'graduation', title: 'Masego — graduation day',     aspectRatio: 'portrait',  src: 'work-masego-main.jpg',   w: 3456, h: 5184 },
  { id: 3,  category: 'studio',     title: 'Lebo — celebration session',  aspectRatio: 'landscape', src: 'work-lebo-main.jpg',     w: 4937, h: 3291 },
  { id: 4,  category: 'outdoor',    title: 'Mofenyi — outdoor portrait',  aspectRatio: 'portrait',  src: 'work-mofenyi-01.jpg',    w: 3456, h: 4838 },
  { id: 5,  category: 'graduation', title: 'Masego — family pride',       aspectRatio: 'landscape', src: 'work-masego-01.jpg',     w: 4963, h: 3456 },
  { id: 6,  category: 'studio',     title: 'Lebo — portrait',             aspectRatio: 'portrait',  src: 'work-lebo-01.jpg',       w: 3456, h: 5184 },
  { id: 7,  category: 'outdoor',    title: 'Mofenyi — landscape',         aspectRatio: 'landscape', src: 'work-mofenyi-02.jpg',    w: 5184, h: 3456 },
  { id: 8,  category: 'graduation', title: 'Masego — yellow suit',        aspectRatio: 'portrait',  src: 'work-masego-02.jpg',     w: 3456, h: 5184 },
  { id: 9,  category: 'studio',     title: 'Lebo — studio portrait',      aspectRatio: 'portrait',  src: 'work-lebo-02.jpg',       w: 3456, h: 4999 },
  { id: 10, category: 'graduation', title: 'Masego — cap and gown',       aspectRatio: 'portrait',  src: 'work-masego-03.jpg',     w: 3456, h: 5184 },
  { id: 11, category: 'studio',     title: 'Lebo — full length',          aspectRatio: 'portrait',  src: 'work-lebo-03.jpg',       w: 2887, h: 4457 },
  { id: 12, category: 'studio',     title: 'Lebo — outdoor light',        aspectRatio: 'landscape', src: 'work-lebo-04.jpg',       w: 4886, h: 3257 },
];

const FILTERS = [
  { label: 'All',         slug: 'all' },
  { label: 'Outdoor',     slug: 'outdoor' },
  { label: 'Studio',      slug: 'studio' },
  { label: 'Graduations', slug: 'graduation' },
  { label: 'Maternity',   slug: 'maternity' },
  { label: 'Family',      slug: 'family' },
  { label: 'Weddings',    slug: 'wedding' },
  { label: 'Milestones',  slug: 'milestones' },
];

@Component({
  selector: 'app-portfolio',
  imports: [ScrollRevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  private route = inject(ActivatedRoute);

  readonly filters = FILTERS;

  private queryCategory = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('category') ?? 'all')),
    { initialValue: 'all' }
  );

  readonly activeFilter = signal(this.queryCategory());

  readonly filtered = computed(() => {
    const f = this.activeFilter();
    return f === 'all' ? GALLERY : GALLERY.filter(item => item.category === f);
  });

  setFilter(slug: string): void {
    this.activeFilter.set(slug);
  }
}

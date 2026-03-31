import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  placeholder: string;
}

const GALLERY: GalleryItem[] = [
  { id: 1,  category: 'newborn',     title: 'Newborn serenity',        aspectRatio: 'portrait',   placeholder: '#C9B99A' },
  { id: 2,  category: 'wedding',     title: 'Golden hour vows',        aspectRatio: 'landscape',  placeholder: '#D4C5A9' },
  { id: 3,  category: 'family',      title: 'Sunday afternoon',        aspectRatio: 'square',     placeholder: '#B8C4B1' },
  { id: 4,  category: 'graduation',  title: 'Cap and gown',            aspectRatio: 'portrait',   placeholder: '#C2BAA8' },
  { id: 5,  category: 'baby-shower', title: 'Expecting joy',           aspectRatio: 'landscape',  placeholder: '#D9D0C0' },
  { id: 6,  category: 'milestones',  title: 'First steps',             aspectRatio: 'square',     placeholder: '#A8B8A3' },
  { id: 7,  category: 'wedding',     title: 'First dance',             aspectRatio: 'portrait',   placeholder: '#BFB09A' },
  { id: 8,  category: 'newborn',     title: 'Tiny hands',              aspectRatio: 'square',     placeholder: '#CBBFA8' },
  { id: 9,  category: 'family',      title: 'Outdoor adventure',       aspectRatio: 'landscape',  placeholder: '#9EAF99' },
  { id: 10, category: 'graduation',  title: 'The big day',             aspectRatio: 'landscape',  placeholder: '#C8BCA8' },
  { id: 11, category: 'baby-shower', title: 'Surrounded by love',      aspectRatio: 'portrait',   placeholder: '#D2C8B5' },
  { id: 12, category: 'milestones',  title: 'Birthday magic',          aspectRatio: 'square',     placeholder: '#B5C2AF' },
];

const FILTERS = [
  { label: 'All',          slug: 'all' },
  { label: 'Newborns',     slug: 'newborn' },
  { label: 'Baby Showers', slug: 'baby-shower' },
  { label: 'Milestones',   slug: 'milestones' },
  { label: 'Graduations',  slug: 'graduation' },
  { label: 'Weddings',     slug: 'wedding' },
  { label: 'Family',       slug: 'family' },
];

@Component({
  selector: 'app-portfolio',
  imports: [ScrollRevealDirective],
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

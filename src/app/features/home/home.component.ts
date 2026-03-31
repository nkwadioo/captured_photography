import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface Category {
  label: string;
  description: string;
  icon: string;
  slug: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly categories: Category[] = [
    { label: 'Newborns', description: 'First breaths, tiny fingers, forever memories.', icon: '🌿', slug: 'newborn' },
    { label: 'Baby Showers', description: 'Celebrating the joy before the arrival.', icon: '✨', slug: 'baby-shower' },
    { label: 'First Steps', description: 'Milestones that pass in the blink of an eye.', icon: '👣', slug: 'milestones' },
    { label: 'Graduations', description: 'The culmination of years of dedication.', icon: '🎓', slug: 'graduation' },
    { label: 'Weddings', description: 'Your love story, told beautifully.', icon: '💍', slug: 'wedding' },
    { label: 'Family', description: 'Indoor and outdoor sessions for the whole family.', icon: '🏡', slug: 'family' },
  ];
}

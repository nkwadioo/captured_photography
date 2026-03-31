import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface ServicePackage {
  name: string;
  category: string;
  duration: string;
  includes: string[];
  startingFrom: string;
  highlight: boolean;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  readonly packages: ServicePackage[] = [
    {
      name: 'Newborn & Baby',
      category: 'newborn',
      duration: '2–3 hours',
      includes: ['Studio setup', 'Up to 3 outfit changes', '30 edited digital images', 'Online gallery'],
      startingFrom: 'R 2 500',
      highlight: false,
    },
    {
      name: 'Wedding Day',
      category: 'wedding',
      duration: 'Full day (8 hrs)',
      includes: ['2 photographers', 'Ceremony & reception', '400+ edited images', 'Private online gallery', 'Print release'],
      startingFrom: 'R 12 000',
      highlight: true,
    },
    {
      name: 'Family Session',
      category: 'family',
      duration: '1–2 hours',
      includes: ['Indoor or outdoor', 'Up to 6 family members', '20 edited digital images', 'Online gallery'],
      startingFrom: 'R 1 800',
      highlight: false,
    },
    {
      name: 'Graduation',
      category: 'graduation',
      duration: '1 hour',
      includes: ['On-location or studio', '15 edited digital images', 'Online gallery'],
      startingFrom: 'R 1 200',
      highlight: false,
    },
    {
      name: 'Baby Shower',
      category: 'baby-shower',
      duration: '2 hours',
      includes: ['Event coverage', '25 edited digital images', 'Online gallery'],
      startingFrom: 'R 1 500',
      highlight: false,
    },
    {
      name: 'Milestones',
      category: 'milestones',
      duration: '1 hour',
      includes: ['First steps, birthdays & more', '15 edited digital images', 'Online gallery'],
      startingFrom: 'R 1 000',
      highlight: false,
    },
  ];
}

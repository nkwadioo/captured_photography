import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface TeamMember {
  name: string;
  role: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollRevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly team: TeamMember[] = [
    { name: 'Letlotlo', role: 'Lead Photographer' },
    { name: 'Tlotli',   role: 'Photographer' },
    { name: 'Tshego',   role: 'Photographer' },
    { name: 'Yvonne',   role: 'Studio Manager' },
  ];

  readonly values = [
    { title: 'Patience first',       body: 'We never rush a session. Great photos take time, and we give every client the space they need.' },
    { title: 'Authentic moments',    body: 'We guide, not direct. The best images come from real emotion, not forced poses.' },
    { title: 'Delivered with care',  body: 'Every image is hand-edited and delivered in a private gallery within 7–14 days.' },
  ];
}

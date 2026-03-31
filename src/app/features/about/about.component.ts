import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  placeholder: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  readonly team: TeamMember[] = [
    {
      name: 'Lerato Dlamini',
      role: 'Lead Photographer & Founder',
      bio: 'With over 10 years behind the lens, Lerato founded Captured with a single belief — that every family deserves beautiful, lasting memories.',
      placeholder: '#C9B99A',
    },
    {
      name: 'Sipho Nkosi',
      role: 'Wedding & Events Photographer',
      bio: 'Sipho specialises in capturing the raw emotion of weddings and celebrations, with a documentary-style approach that feels natural and timeless.',
      placeholder: '#8A9E85',
    },
  ];

  readonly values = [
    { title: 'Patience first', body: 'We never rush a session. Great photos take time, and we give every client the space they need.' },
    { title: 'Authentic moments', body: 'We guide, not direct. The best images come from real emotion, not forced poses.' },
    { title: 'Delivered with care', body: 'Every image is hand-edited and delivered in a private gallery within 7–14 days.' },
  ];
}

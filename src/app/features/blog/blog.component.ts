import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface BlogPost {
  title: string;
  excerpt: string;
  img: string;
  imgAlt: string;
  imgW: number;
  imgH: number;
  tag: string;
  featured: boolean;
}

@Component({
  selector: 'app-blog',
  imports: [ScrollRevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {
  readonly posts: BlogPost[] = [
    {
      title: "The Gift of New Beginnings: Dineo's Story",
      excerpt: "Welcoming the newest addition to the family — Captured Photography is honoured to freeze this precious moment in time, celebrating the pure love and joy of parenthood.",
      img: 'blog-01-dineo.png',
      imgAlt: "Dineo's newborn session",
      imgW: 800, imgH: 600,
      tag: 'Newborn',
      featured: true,
    },
    {
      title: "A Portrait of Love: Lebo's Family Experience",
      excerpt: "A long-time friend of Captured Photography, Lebo returned to celebrate a personal milestone with a joyful session full of champagne, laughter, and all.",
      img: 'blog-02-lebo-family.png',
      imgAlt: "Lebo's family portrait session",
      imgW: 800, imgH: 600,
      tag: 'Family',
      featured: false,
    },
    {
      title: 'Milestones That Matter',
      excerpt: 'From tiny steps to big dreams, every moment is worth cherishing. Here is why we believe milestone photography is one of the most meaningful gifts you can give your family.',
      img: 'blog-03-milestones.png',
      imgAlt: 'Baby milestone photography',
      imgW: 800, imgH: 600,
      tag: 'Milestones',
      featured: false,
    },
    {
      title: 'The Power of Persistence',
      excerpt: 'Behind every great photograph is a story of patience — waiting for the right light, the right expression, the right moment. Here is what persistence looks like behind the lens.',
      img: 'blog-03-milestones.png',
      imgAlt: 'Photography behind the scenes',
      imgW: 800, imgH: 600,
      tag: 'Behind the Lens',
      featured: false,
    },
    {
      title: 'Dreaming Big',
      excerpt: 'Celebrating her second academic achievement, Masego\'s graduation was a day filled with pride and joy — and a stunning yellow suit that stopped everyone in their tracks.',
      img: 'work-masego-main.jpg',
      imgAlt: "Masego's graduation portrait",
      imgW: 3456, imgH: 5184,
      tag: 'Graduation',
      featured: false,
    },
    {
      title: 'A New Chapter Begins',
      excerpt: 'Every wedding is a new chapter. We walk with you through the ceremony, the first dance, and all the quiet moments in between that make your day uniquely yours.',
      img: 'work-lebo-04.jpg',
      imgAlt: 'Wedding photography session',
      imgW: 4886, imgH: 3257,
      tag: 'Weddings',
      featured: false,
    },
    {
      title: 'The Art of Preserving Moments',
      excerpt: 'Photography is not just about taking pictures — it is about preserving the feeling of a moment so that years from now, you can close your eyes and be right back there.',
      img: 'work-mofenyi-01.jpg',
      imgAlt: 'Outdoor portrait session',
      imgW: 3456, imgH: 4838,
      tag: 'Reflections',
      featured: false,
    },
  ];

  get featuredPost(): BlogPost {
    return this.posts[0];
  }

  get remainingPosts(): BlogPost[] {
    return this.posts.slice(1);
  }
}

import { ChangeDetectionStrategy, Component, signal, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

interface Slide {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Category {
  label: string;
  description: string;
  slug: string;
  img: string;
  imgAlt: string;
  imgW: number;
  imgH: number;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ScrollRevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly slides: Slide[] = [
    { src: 'home-slide-01.webp', alt: 'Family Christmas session — mother and daughter in front of a decorated tree', width: 4131, height: 3456 },
    { src: 'home-slide-02.webp', alt: 'Outdoor portrait session', width: 4937, height: 3291 },
    { src: 'home-slide-03.webp', alt: 'Studio portrait session', width: 3456, height: 5184 },
  ];

  readonly activeSlide = signal(0);

  readonly categories: Category[] = [
    { label: 'Outdoor Sessions',       description: 'Natural light, open spaces, authentic moments.',          slug: 'outdoor',    img: 'work-mofenyi-main.jpg',  imgAlt: 'Outdoor family session',    imgW: 4131, imgH: 3456 },
    { label: 'Studio Sessions',        description: 'Controlled, beautiful light in our Pretoria studio.',     slug: 'studio',     img: 'work-lebo-main.jpg',     imgAlt: 'Studio celebration session', imgW: 4937, imgH: 3291 },
    { label: 'Baby Milestones',        description: 'First steps, first birthdays — every tiny triumph.',      slug: 'milestones', img: 'work-mofenyi-01.jpg',    imgAlt: 'Baby milestone session',    imgW: 3456, imgH: 4838 },
    { label: 'Maternity',              description: 'Celebrating the beauty of new life on the way.',          slug: 'maternity',  img: 'work-lebo-01.jpg',       imgAlt: 'Maternity portrait session', imgW: 3456, imgH: 5184 },
    { label: 'Family Sessions',        description: 'Indoor and outdoor setups for the whole family.',         slug: 'family',     img: 'work-masego-01.jpg',     imgAlt: 'Family portrait session',   imgW: 4963, imgH: 3456 },
    { label: 'Weddings & Graduations', description: 'Your biggest milestones, captured with care.',            slug: 'wedding',    img: 'work-masego-main.jpg',   imgAlt: 'Graduation portrait',       imgW: 3456, imgH: 5184 },
  ];

  nextSlide(): void {
    this.activeSlide.update(i => (i + 1) % this.slides.length);
  }

  prevSlide(): void {
    this.activeSlide.update(i => (i - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number): void {
    this.activeSlide.set(index);
  }
}

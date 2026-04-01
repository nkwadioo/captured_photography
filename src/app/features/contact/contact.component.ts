import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, ScrollRevealDirective, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  readonly submitState = signal<SubmitState>('idle');

  readonly sessionTypes = [
    'Weddings',
    'Family Portraits',
    'Maternity',
    'Baby Milestones',
    'Indoor Studio Sessions',
    'Outdoor Sessions',
    'Graduations',
    'Other',
  ];

  readonly referralSources = [
    'Instagram',
    'Facebook',
    'TikTok',
    'Google Search',
    'Word of Mouth / Referral',
    'Friend or Family Recommendation',
    'Repeat Client',
    'WhatsApp Status / Broadcast',
    'Community Group (Facebook / WhatsApp)',
    'Online Advertisement',
    'Other',
  ];

  readonly form = this.fb.group({
    name:        ['', [Validators.required, Validators.minLength(2)]],
    email:       ['', [Validators.required, Validators.email]],
    phone:       [''],
    sessionType: ['', Validators.required],
    referral:    ['', Validators.required],
    message:     ['', [Validators.required, Validators.minLength(10)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitState.set('submitting');
    setTimeout(() => {
      this.submitState.set('success');
      this.form.reset();
    }, 1200);
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl.touched);
  }
}

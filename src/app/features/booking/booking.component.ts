import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css',
})
export class BookingComponent {
  private fb = inject(FormBuilder);

  readonly submitState = signal<SubmitState>('idle');

  readonly sessionTypes = [
    'Newborn & Baby',
    'Baby Shower',
    'Milestones',
    'Graduation',
    'Wedding',
    'Family (Indoor)',
    'Family (Outdoor)',
    'Custom / Other',
  ];

  readonly form = this.fb.group({
    firstName:   ['', [Validators.required, Validators.minLength(2)]],
    lastName:    ['', [Validators.required, Validators.minLength(2)]],
    email:       ['', [Validators.required, Validators.email]],
    phone:       ['', [Validators.required, Validators.pattern(/^[0-9+\s\-()]{7,15}$/)]],
    sessionType: ['', Validators.required],
    preferredDate: ['', Validators.required],
    location:    ['studio'],
    notes:       [''],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitState.set('submitting');

    // Simulate async submission — replace with real API call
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

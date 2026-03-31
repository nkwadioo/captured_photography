import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  readonly submitState = signal<SubmitState>('idle');

  readonly enquiryTypes = [
    'General enquiry',
    'Quotation request',
    'Wedding photography',
    'Newborn session',
    'Family session',
    'Corporate / event',
    'Other',
  ];

  readonly form = this.fb.group({
    name:        ['', [Validators.required, Validators.minLength(2)]],
    email:       ['', [Validators.required, Validators.email]],
    phone:       [''],
    enquiryType: ['', Validators.required],
    message:     ['', [Validators.required, Validators.minLength(10)]],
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

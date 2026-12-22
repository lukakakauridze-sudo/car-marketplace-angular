import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Car } from '../../models/car.model';

@Component({
  selector: 'app-contact-seller',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-seller.html',
  styleUrl: './contact-seller.scss',
})
export class ContactSeller {
  @Input({ required: true }) car!: Car;

  private fb = inject(FormBuilder);

  submitted = false;
  successMessage: string | null = null;

  contactForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)]],
    message: [
      '',
      [Validators.required, Validators.minLength(10), Validators.maxLength(500)],
    ],
  });

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = null;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.successMessage = `თქვენი შეტყობინება წარმატებით გაიგზავნა გამყიდველთან (${this.car.seller.name})!`;
    this.contactForm.reset();
    this.submitted = false;
  }
}
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {


  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  errorMsg = '';
  isLoading = false;
  userData: { name: string; email: string; mobiles: string[] } | null = null;

  registerForm = this.fb.group(
    {
      fullName: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern(/^[a-zA-Z ]+$/)
      ]],

      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ]],

      mobiles: this.fb.array([
        this.createMobile()
      ]),

      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9]{8,}$/)
      ]],

      confirmPassword: ['', Validators.required]
    },
    { validators: this.passwordMatchValidator }
  );

  get mobiles(): FormArray {
    return this.registerForm.get('mobiles') as FormArray;
  }

  createMobile() {
    return this.fb.control('', [
      Validators.required,
      Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)
    ]);
  }

  addMobile() {
    if (this.mobiles.length >= 3) {
      this.toastr.info('You can add up to 3 mobile numbers.', 'Mobile numbers');
      return;
    }

    this.mobiles.push(this.createMobile());
  }

  removeMobile(i: number) {
    if (this.mobiles.length === 1) {
      return;
    }

    this.mobiles.removeAt(i);
  }

  passwordMatchValidator(group: AbstractControl) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  register() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMsg = '';

    const { fullName, email, password, mobiles } = this.registerForm.getRawValue();

    const customer = {
      name: fullName?.trim() || '',
      email: email?.trim().toLowerCase() || '',
      password: password || '',
      avatar: 'https://picsum.photos/seed/ada-customer/300/300'
    };

    this.authService.register(customer).subscribe({
      next: () => {
        this.userData = {
          name: customer.name,
          email: customer.email,
          mobiles: mobiles?.filter(Boolean) as string[]
        };

        this.toastr.success('Your account is ready. Please sign in.', 'Welcome to Ada Store');
        this.resetForm(false);
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'We could not create your account right now.';
        this.toastr.error(this.errorMsg, 'Registration failed');
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }

  resetForm(clearPreview = true) {
    this.registerForm.reset();
    this.mobiles.clear();
    this.addMobile();

    if (clearPreview) {
      this.userData = null;
      this.errorMsg = '';
    }
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.registerForm.get(controlName);
    return !!control?.hasError(errorName) && (control.dirty || control.touched);
  }

  mobileHasError(index: number): boolean {
    const control = this.mobiles.at(index);
    return control.invalid && (control.dirty || control.touched);
  }

  get passwordValue(): string {
    return this.registerForm.get('password')?.value || '';
  }

  passwordHasLetter(): boolean {
    return /[A-Za-z]/.test(this.passwordValue);
  }

  passwordHasNumber(): boolean {
    return /\d/.test(this.passwordValue);
  }

  passwordHasSpecialChar(): boolean {
    return /[@$!%*?&]/.test(this.passwordValue);
  }
}

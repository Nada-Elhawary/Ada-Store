import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

 loginForm: FormGroup;
  errorMsg: string = '';
  isLoading = false;
  loggedUser: any = null;

  constructor(
    private toastr: ToastrService,
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMsg = '';

    const { email, password } = this.loginForm.value;

    this.authService.login({ email, password }).subscribe({
      next: (data: any) => {
        this.authService.setToken(data.access_token);

        this.loginForm.reset();

        this.toastr.success('Login successful', 'Welcome!');

        this.router.navigate(['/products']);
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Invalid credentials. Please try again.';
        this.isLoading = false;
      },

      complete: () => {
        this.isLoading = false;
      },
    });
  }

  onReset() {
    this.loginForm.reset();
    this.errorMsg = '';
  }

}

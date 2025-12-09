import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router } from '@angular/router';
import { Account } from '../../../Core/services/account';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MatFormField, MatInput, MatCard, MatButton ,MatError ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb = inject(FormBuilder);
  private AccountService = inject(Account);
  private router = inject(Router);
  validationErrors?: string[];

  registerForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(
          '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,}$'
        ),
      ],
    ],
  });

  onSubmit() {
    this.AccountService.register(this.registerForm.value).subscribe({
      next: () => {
        this.AccountService.login({
          email: this.registerForm.value.email,
          password: this.registerForm.value.password,
        }).subscribe(() => {
          this.AccountService.getUserInfo();
          this.router.navigateByUrl('/catalog');
        });
      },
      error: (error) => {
        this.validationErrors = error;
      },
    });
  }
}

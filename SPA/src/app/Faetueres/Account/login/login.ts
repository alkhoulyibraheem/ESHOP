import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Account } from '../../../Core/services/account';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { CryptoService } from '../../../Shared/Helper/crypto';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatCard, MatFormField, MatInput, MatButton],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private accountService = inject(Account);
  private router = inject(Router);
  private activeRouter = inject(ActivatedRoute);
  routeUrl = '/catalog';
  constructor() {
    const returnUrl = this.activeRouter.snapshot.queryParams['returnUrl'];
    if (returnUrl) this.routeUrl = returnUrl;
  }

  loginForm = this.fb.group({
    email: '',
    password: '',
  });

  onSubmit() {
    this.accountService.login(this.loginForm.value).subscribe({
      next: () => {
        this.accountService.getUserInfo();
        const secretKey = CryptoService.encryptData(environment.secretKey);
        localStorage.setItem('e-d', secretKey);
        this.router.navigateByUrl(this.routeUrl);

      },
      error: (error) => console.log(error),
    });
  }
}


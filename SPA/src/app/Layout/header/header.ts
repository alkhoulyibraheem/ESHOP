import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatToolbar } from '@angular/material/toolbar';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Loading } from '../../Core/services/loading';
import { CartsService } from '../../Core/services/carts';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Account } from '../../Core/services/account';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { IsAdmin } from '../../Shared/Directives/is-admin';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbar,
    MatBadge,
    MatIcon,
    MatButton,
    RouterLink,
    RouterLinkActive,
    MatProgressBar,
    AsyncPipe,
    MatMenu,
    MatDivider,
    MatMenuTrigger,
    MatMenuItem,
    IsAdmin 
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  loadingser = inject(Loading);
  cartser = inject(CartsService);
  AccountService = inject(Account);
  private Router = inject(Router);

  logout() {
    this.AccountService.logout().subscribe({
      next: () => {
        this.AccountService.currentUser.set(null);
        localStorage.removeItem('e-d');
        this.Router.navigateByUrl('/');
      },
      error: () => {
        this.AccountService.currentUser.set(null);
        this.Router.navigateByUrl('/');
      },
    });
  }
}

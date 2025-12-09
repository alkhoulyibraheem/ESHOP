import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { address, User } from '../../Shared/Models/User';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Account {
  private baseUrl = environment.APIUrl;
  private http = inject(HttpClient);
  currentUser = signal<User | null>(null);
  IsAdmin = computed(() => {
    const Roles = this.currentUser()?.role;
    return Array.isArray(Roles) ? Roles.includes('Admin') : Roles==='admin';
  });

  register(values: any) {
    return this.http.post(this.baseUrl + 'Account/register', values);
  }

  login(values: any) {
    let params = new HttpParams();
    params = params.append('useCookies', true);
    return this.http.post<User>(this.baseUrl + 'login', values, {
      params,
      withCredentials: true,
    });
  }

  getUserInfo() {
    return this.http
      .get<User>(this.baseUrl + 'Account/user-info', { withCredentials: true })
      .subscribe({
        next: (user) => {
          console.log('Full response:', user); // 🔹 تحقق مما يتم إرجاعه
          if (!user) {
            console.warn('User is null');
            return;
          }
          console.log('First Name:', user.firstName); // صحيح
          console.log('Last Name:', user.lasttName); // لاحظ الاسم كما في الـ API
          console.log('Email:', user.email);
          this.currentUser.set(user);
        },
        error: (err) => console.log(err),
      });
  }

  logout() {
    return this.http.get(this.baseUrl + 'Account/logout', {
      withCredentials: true,
    });
  }

  updateAddress(address: address) {
    return this.http.post(this.baseUrl + 'Account/address', address).pipe(
      tap(() => {
        this.currentUser.update((user) => {
          if (!user) return user;

          const updatedUser = { ...user, Address: address };

          console.log('Address updated in currentUser signal:', updatedUser.Address);
          return updatedUser;
        });
      })
    );
  }
}

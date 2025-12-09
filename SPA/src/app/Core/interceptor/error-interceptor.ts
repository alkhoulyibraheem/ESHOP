import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { catchError } from 'rxjs';
import { throwError } from 'rxjs/internal/observable/throwError';
import { Snackbar } from '../services/snackbar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackbar = inject(Snackbar);
  const router = inject(Router);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 400) {
        if (error.error.errors) {
          const modalStateErrors = [];
          for (const key in error.error.errors) {
            if (error.error.errors[key]) {
              modalStateErrors.push(error.error.errors[key]);
            }
          }
          modalStateErrors.forEach((msg, index) => {
            setTimeout(() => {
              snackbar.error(msg);
            }, index * 1500); // 1000ms = 1s بين كل رسالة
          });
          throw modalStateErrors.flat();
        } else {
          snackbar.error(error.error.title || error.error);
        }
      } 
      if (error.status === 401) snackbar.error(error.error.title || error.error);
      if (error.status === 403) snackbar.error("Unauthorized");
      if (error.status === 404) snackbar.error(error.error.title || error.error);
      if (error.status === 500) {
        const navigationExtras: NavigationExtras = {
          state: { error: error.error },
        };
        router.navigateByUrl('/server-error' , navigationExtras);
      }
      return throwError(() => error);
    })
  );
};

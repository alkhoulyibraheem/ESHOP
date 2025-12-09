import { HttpInterceptorFn } from '@angular/common/http';
import { Loading } from '../services/loading';
import { inject } from '@angular/core';
import { delay, finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(Loading);
  loadingService.Busy();
  console.log('loading');
  return next(req).pipe(
    finalize(() => loadingService.Idle())
    
  );
};

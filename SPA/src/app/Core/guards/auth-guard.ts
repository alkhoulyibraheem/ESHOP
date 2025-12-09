import { inject } from '@angular/core/primitives/di';
import { CanActivateFn, Router } from '@angular/router';
import { CryptoService } from '../../Shared/Helper/crypto';

export const authGuard: CanActivateFn = (route, state) => {
  const Rout = inject(Router);
  let encryptData = localStorage.getItem('e-d');
  let secretKey = null;
   
  if (encryptData) {
    secretKey = CryptoService.decryptData(encryptData);
  }
  if (secretKey) {
    console.log('Access granted - User is logged in');
    return true;
  } else {
    console.log('Access denied - Users must be logged in to access this page');
    Rout.navigate(['/Account/Login'],{ queryParams: { returnUrl: state.url } });
  }
  return false;
};

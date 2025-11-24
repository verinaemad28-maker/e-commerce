import { inject } from '@angular/core';
import { CanActivateFn, Router, RouterPreloader } from '@angular/router';
import e from 'express';
import { CookieService } from 'ngx-cookie-service';

export const authGuard: CanActivateFn = (route, state) => {
  const cookieService = inject(CookieService);
  const router = inject(Router);

  if(cookieService.get('token')){
    return true;
  }
  else{ 
    return router.parseUrl('/login');
  }
};

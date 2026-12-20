import { HttpInterceptorFn } from '@angular/common/http';

// Sanctum pide que las peticiones de la SPA indiquen que esperan JSON.
export const jsonInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { Accept: 'application/json' } }));

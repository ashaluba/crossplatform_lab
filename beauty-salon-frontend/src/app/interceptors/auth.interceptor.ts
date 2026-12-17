import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthService);
    const token = auth.session()?.token;
    const request = token && req.url.startsWith('/api/') ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
    return next(request).pipe(catchError((err: HttpErrorResponse) => {
        if (err.status === 401 && token && !req.url.startsWith('/api/auth/'))
            auth.logout();
        return throwError(() => err);
    }));
};

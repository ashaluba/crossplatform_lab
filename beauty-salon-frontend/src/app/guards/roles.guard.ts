import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/auth.model';

export const rolesGuard = (roles: Role[]): CanActivateFn => () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.role)
        return router.createUrlTree(['/login']);
    return roles.includes(auth.role) || router.createUrlTree(['/services']);
};

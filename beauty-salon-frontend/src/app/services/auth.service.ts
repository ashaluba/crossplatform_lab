import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { Session } from '../models/auth.model';
import { Row } from '../models/resource.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    readonly session = signal<Session | null>(this.restore());

    private restore(): Session | null {
        try {
            const s: Session = JSON.parse(sessionStorage.getItem('salon-session') || 'null');
            if (!s?.token || !s.user)
                return null;
            const part = s.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
            if (JSON.parse(atob(part)).exp * 1000 <= Date.now()) {
                sessionStorage.removeItem('salon-session');
                return null;
            }
            return s;
        }
        catch {
            return null;
        }
    }

    authenticate(mode: 'login' | 'register', body: Row) {
        return this.http.post<Session>(`/api/auth/${mode}`, body).pipe(tap(s => {
            sessionStorage.setItem('salon-session', JSON.stringify(s));
            this.session.set(s);
        }));
    }

    logout() {
        sessionStorage.removeItem('salon-session');
        this.session.set(null);
        this.router.navigate(['/login']);
    }

    get role() {
        return this.session()?.user.role;
    }
}

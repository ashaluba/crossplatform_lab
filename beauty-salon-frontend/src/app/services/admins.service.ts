import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { Row } from '../models/resource.model';
import { User } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AdminsService {
    private api = inject(ApiService);

    create(body: Row) {
        return this.api.create<User>('admins', body);
    }
}

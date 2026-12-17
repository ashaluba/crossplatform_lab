import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Row } from '../models/resource.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private http = inject(HttpClient);

    list<T extends Row = Row>(path: string) {
        return this.http.get<T[]>(`/api/${path}`);
    }

    get<T extends Row = Row>(path: string, id: number) {
        return this.http.get<T>(`/api/${path}/${id}`);
    }

    create<T extends Row = Row>(path: string, body: Row) {
        return this.http.post<T>(`/api/${path}`, body);
    }

    update(path: string, id: number, body: Row) {
        return this.http.put<void>(`/api/${path}/${id}`, body);
    }

    remove(path: string, id: number) {
        return this.http.delete<void>(`/api/${path}/${id}`);
    }
}

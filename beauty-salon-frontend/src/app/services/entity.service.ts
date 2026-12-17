import { inject } from '@angular/core';
import { ApiService } from './api.service';
import { Row } from '../models/resource.model';

// Общие HTTP-операции для сущностей с собственным REST-ресурсом.
export abstract class EntityService<T extends Row> {
    protected readonly api = inject(ApiService);
    protected abstract readonly path: string;

    list() {
        return this.api.list<T>(this.path);
    }

    get(id: number) {
        return this.api.get<T>(this.path, id);
    }

    create(body: Row) {
        return this.api.create<T>(this.path, body);
    }

    update(id: number, body: Row) {
        return this.api.update(this.path, id, body);
    }

    remove(id: number) {
        return this.api.remove(this.path, id);
    }
}

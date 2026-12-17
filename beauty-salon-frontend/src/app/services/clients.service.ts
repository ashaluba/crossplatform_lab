import { Injectable } from '@angular/core';
import { EntityService } from './entity.service';
import { Client } from '../models/salon.model';

@Injectable({ providedIn: 'root' })
export class ClientsService extends EntityService<Client> {
    protected readonly path = 'clients';
}

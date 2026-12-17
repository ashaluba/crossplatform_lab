import { Injectable } from '@angular/core';
import { EntityService } from './entity.service';
import { SalonService } from '../models/salon.model';

@Injectable({ providedIn: 'root' })
export class ServicesService extends EntityService<SalonService> {
    protected readonly path = 'services';
}

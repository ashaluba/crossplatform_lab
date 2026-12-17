import { Injectable } from '@angular/core';
import { EntityService } from './entity.service';
import { Appointment } from '../models/salon.model';

@Injectable({ providedIn: 'root' })
export class AppointmentsService extends EntityService<Appointment> {
    protected readonly path = 'appointments';
}

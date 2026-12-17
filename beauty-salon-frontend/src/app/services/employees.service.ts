import { Injectable } from '@angular/core';
import { EntityService } from './entity.service';
import { Employee } from '../models/salon.model';

@Injectable({ providedIn: 'root' })
export class EmployeesService extends EntityService<Employee> {
    protected readonly path = 'employees';
}

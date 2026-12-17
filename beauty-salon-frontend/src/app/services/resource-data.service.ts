import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Row } from '../models/resource.model';
import { EntityService } from './entity.service';
import { ServicesService } from './services.service';
import { EmployeesService } from './employees.service';
import { ClientsService } from './clients.service';
import { AppointmentsService } from './appointments.service';
import { ReportsService } from './reports.service';

// Связывает универсальный интерфейс списка с сервисом выбранного раздела.
@Injectable({ providedIn: 'root' })
export class ResourceDataService {
    private entities: Record<string, EntityService<Row>> = {
        services: inject(ServicesService),
        employees: inject(EmployeesService),
        clients: inject(ClientsService),
        appointments: inject(AppointmentsService)
    };
    private reports = inject(ReportsService);

    list(path: string): Observable<Row[]> {
        switch (path) {
            case 'reports/services-summary':
                return this.reports.servicesSummary();
            case 'reports/appointments-with-details':
                return this.reports.appointmentsWithDetails();
            case 'reports/clients-by-appointments':
                return this.reports.clientsByAppointments();
            default:
                return this.entity(path).list();
        }
    }

    private entity(path: string): EntityService<Row> {
        const service = this.entities[path];
        if (!service)
            throw new Error('Неизвестный REST-ресурс: ' + path);
        return service;
    }

    get(path: string, id: number) {
        return this.entity(path).get(id);
    }

    create(path: string, body: Row) {
        return this.entity(path).create(body);
    }

    update(path: string, id: number, body: Row) {
        return this.entity(path).update(id, body);
    }

    remove(path: string, id: number) {
        return this.entity(path).remove(id);
    }
}

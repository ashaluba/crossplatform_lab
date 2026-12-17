import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';
import { ServicesSummary, AppointmentsWithDetails, ClientsByAppointments } from '../models/salon.model';

@Injectable({ providedIn: 'root' })
export class ReportsService {
    private api = inject(ApiService);

    servicesSummary() {
        return this.api.list<ServicesSummary>('reports/services-summary');
    }

    appointmentsWithDetails() {
        return this.api.list<AppointmentsWithDetails>('reports/appointments-with-details');
    }

    clientsByAppointments() {
        return this.api.list<ClientsByAppointments>('reports/clients-by-appointments');
    }
}

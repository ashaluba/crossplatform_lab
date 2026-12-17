import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { clientsByAppointmentsConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './clients-by-appointments.component.html'
})
export class ClientsByAppointmentsComponent {
    readonly config = clientsByAppointmentsConfig;
}

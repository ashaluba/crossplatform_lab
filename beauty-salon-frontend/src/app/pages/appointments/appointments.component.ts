import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { appointmentsConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './appointments.component.html'
})
export class AppointmentsComponent {
    readonly config = appointmentsConfig;
}

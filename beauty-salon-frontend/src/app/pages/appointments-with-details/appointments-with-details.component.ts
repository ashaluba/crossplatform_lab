import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { appointmentsWithDetailsConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './appointments-with-details.component.html'
})
export class AppointmentsWithDetailsComponent {
    readonly config = appointmentsWithDetailsConfig;
}

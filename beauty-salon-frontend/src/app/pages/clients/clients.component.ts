import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { clientsConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './clients.component.html'
})
export class ClientsComponent {
    readonly config = clientsConfig;
}

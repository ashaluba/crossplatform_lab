import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { servicesConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './services.component.html'
})
export class ServicesComponent {
    readonly config = servicesConfig;
}

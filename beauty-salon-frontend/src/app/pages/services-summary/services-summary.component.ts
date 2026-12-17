import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { servicesSummaryConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './services-summary.component.html'
})
export class ServicesSummaryComponent {
    readonly config = servicesSummaryConfig;
}

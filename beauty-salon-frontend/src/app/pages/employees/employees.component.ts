import { Component } from '@angular/core';
import { ResourceComponent } from '../../components/resource-view/resource.component';
import { employeesConfig } from '../../config/navigation.config';

@Component({
    standalone: true,
    imports: [ResourceComponent],
    templateUrl: './employees.component.html'
})
export class EmployeesComponent {
    readonly config = employeesConfig;
}

import { Routes } from '@angular/router';
import { rolesGuard } from './guards/roles.guard';
import { Resource } from './models/resource.model';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ServicesComponent } from './pages/services/services.component';
import { servicesConfig } from './config/navigation.config';
import { EmployeesComponent } from './pages/employees/employees.component';
import { employeesConfig } from './config/navigation.config';
import { ClientsComponent } from './pages/clients/clients.component';
import { clientsConfig } from './config/navigation.config';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { appointmentsConfig } from './config/navigation.config';
import { ServicesSummaryComponent } from './pages/services-summary/services-summary.component';
import { servicesSummaryConfig } from './config/navigation.config';
import { AppointmentsWithDetailsComponent } from './pages/appointments-with-details/appointments-with-details.component';
import { appointmentsWithDetailsConfig } from './config/navigation.config';
import { ClientsByAppointmentsComponent } from './pages/clients-by-appointments/clients-by-appointments.component';
import { clientsByAppointmentsConfig } from './config/navigation.config';

const guards = (resource: Resource) => resource.roles ? [rolesGuard(resource.roles)] : [];

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'services'
    },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: servicesConfig.path,
        component: ServicesComponent,
        canActivate: guards(servicesConfig)
    },
    {
        path: employeesConfig.path,
        component: EmployeesComponent,
        canActivate: guards(employeesConfig)
    },
    {
        path: clientsConfig.path,
        component: ClientsComponent,
        canActivate: guards(clientsConfig)
    },
    {
        path: appointmentsConfig.path,
        component: AppointmentsComponent,
        canActivate: guards(appointmentsConfig)
    },
    {
        path: servicesSummaryConfig.path,
        component: ServicesSummaryComponent,
        canActivate: guards(servicesSummaryConfig)
    },
    {
        path: appointmentsWithDetailsConfig.path,
        component: AppointmentsWithDetailsComponent,
        canActivate: guards(appointmentsWithDetailsConfig)
    },
    {
        path: clientsByAppointmentsConfig.path,
        component: ClientsByAppointmentsComponent,
        canActivate: guards(clientsByAppointmentsConfig)
    },
    {
        path: 'admins/new',
        component: AdminComponent,
        canActivate: [rolesGuard(['Admin'])]
    },
    { path: '**', redirectTo: 'services' }
];

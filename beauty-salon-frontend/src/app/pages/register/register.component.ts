import { Component } from '@angular/core';
import { AuthComponent } from '../../components/auth-form/auth-form.component';

@Component({
    standalone: true,
    imports: [AuthComponent],
    templateUrl: './register.component.html'
})
export class RegisterComponent {
}

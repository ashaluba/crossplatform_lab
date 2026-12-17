import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Row } from '../../models/resource.model';
import { errorText } from '../../utils/api-error';
import { credentialsFields, identityFields, phoneField } from '../../config/form-fields.config';
import { Field } from '../../models/resource.model';
import { FormFieldsComponent } from '../form-fields/form-fields.component';

@Component({
    selector: 'app-auth-form',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, FormFieldsComponent],
    templateUrl: './auth-form.component.html',
    styleUrl: './auth-form.component.css'
})
export class AuthComponent implements OnInit {
    private router = inject(Router);
    private auth = inject(AuthService);
    @Input()
    register = false;
    model: Row = {};
    error = '';
    busy = false;
    fields: Field[] = [];

    ngOnInit() {
        this.fields = this.register ? [...identityFields, phoneField, ...credentialsFields] : [
            credentialsFields[0],
            { ...credentialsFields[1], minLength: undefined }
        ];
        this.model = {};
        this.error = '';
    }

    submit(form: NgForm) {
        if (form.invalid || this.busy)
            return;
        this.error = '';
        this.busy = true;
        this.auth.authenticate(this.register ? 'register' : 'login', this.model).subscribe({ next: () => {
                this.busy = false;
                this.router.navigate(['/appointments']);
            }, error: e => {
                this.error = errorText(e);
                this.busy = false;
            } });
    }
}

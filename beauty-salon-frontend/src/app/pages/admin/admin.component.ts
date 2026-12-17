import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AdminsService } from '../../services/admins.service';
import { Row } from '../../models/resource.model';
import { errorText } from '../../utils/api-error';
import { identityFields, credentialsFields } from '../../config/form-fields.config';
import { FormFieldsComponent } from '../../components/form-fields/form-fields.component';

@Component({
    standalone: true,
    imports: [CommonModule, FormsModule, FormFieldsComponent],
    templateUrl: './admin.component.html',
    styleUrl: './admin.component.css'
})
export class AdminComponent {
    private api = inject(AdminsService);
    fields = [...identityFields, ...credentialsFields];
    model: Row = {};
    busy = false;
    error = '';
    message = '';

    submit(form: NgForm) {
        if (form.invalid || this.busy)
            return;
        this.error = '';
        this.message = '';
        this.busy = true;
        this.api.create(this.model).subscribe({ next: r => {
                this.busy = false;
                this.message = `Администратор ${r['firstName']} ${r['lastName']} создан.`;
                this.model = {};
                form.resetForm();
            }, error: e => {
                this.error = errorText(e);
                this.busy = false;
            } });
    }
}

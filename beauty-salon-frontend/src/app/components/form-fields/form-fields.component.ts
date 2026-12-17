import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ControlContainer, NgForm } from '@angular/forms';
import { Row } from '../../models/resource.model';
import { Field } from '../../models/resource.model';

@Component({
    selector: 'app-form-fields',
    standalone: true,
    imports: [CommonModule, FormsModule],
    viewProviders: [{ provide: ControlContainer, useExisting: NgForm }],
    templateUrl: './form-fields.component.html',
    styleUrl: './form-fields.component.css'
})
export class FormFieldsComponent {
    @Input({ required: true })
    fields: Field[] = [];
    @Input({ required: true })
    model: Row = {};
    @Input()
    lookups: Record<string, Row[]> = {};
    @Input()
    disabled = false;

    trackOption(_index: number, option: {
        value: string | number;
    }) {
        return option.value;
    }

    options(field: Field) {
        if (field.options)
            return field.options;
        return (this.lookups[field.lookup || ''] || []).map(r => ({ value: r['id'], label: r['serviceName'] || `${r['firstName']} ${r['lastName']} · #${r['id']}` }));
    }
}

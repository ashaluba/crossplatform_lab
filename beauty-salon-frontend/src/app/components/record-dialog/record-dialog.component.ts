import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Field, Resource } from '../../models/resource.model';
import { Row } from '../../models/resource.model';
import { formatValue } from '../../utils/row-format';
import { FormFieldsComponent } from '../form-fields/form-fields.component';

@Component({
    selector: 'app-record-dialog',
    standalone: true,
    imports: [CommonModule, FormsModule, FormFieldsComponent],
    templateUrl: './record-dialog.component.html',
    styleUrl: './record-dialog.component.css'
})
export class RecordDialogComponent {
    @Input({ required: true })
    config!: Resource;
    @Input()
    mode: 'create' | 'edit' | 'detail' | null = null;
    @Input()
    selected: Row | null = null;
    @Input()
    model: Row = {};
    @Input()
    fields: Field[] = [];
    @Input()
    lookups: Record<string, Row[]> = {};
    @Input()
    busy = false;
    @Input()
    formError = '';
    @Output()
    closed = new EventEmitter<void>();
    @Output()
    saved = new EventEmitter<NgForm>();
    format = formatValue;
}

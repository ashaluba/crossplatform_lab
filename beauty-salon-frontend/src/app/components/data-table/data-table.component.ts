import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Resource } from '../../models/resource.model';
import { Row } from '../../models/resource.model';
import { formatValue } from '../../utils/row-format';

@Component({
    selector: 'app-data-table',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './data-table.component.html',
    styleUrl: './data-table.component.css'
})
export class DataTableComponent {
    @Input({ required: true })
    config!: Resource;
    @Input()
    rows: Row[] = [];
    @Input()
    canEdit = false;
    @Input()
    busy = false;
    @Output()
    detail = new EventEmitter<Row>();
    @Output()
    edit = new EventEmitter<Row>();
    @Output()
    deleted = new EventEmitter<Row>();
    format = formatValue;
    @Input()
    sortKey = '';
    @Input()
    direction = 1;
    @Output()
    sortChanged = new EventEmitter<string>();
}

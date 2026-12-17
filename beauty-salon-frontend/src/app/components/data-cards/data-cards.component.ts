import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Resource } from '../../models/resource.model';
import { Row } from '../../models/resource.model';
import { formatValue, rowTitle } from '../../utils/row-format';

@Component({
    selector: 'app-data-cards',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './data-cards.component.html',
    styleUrl: './data-cards.component.css'
})
export class DataCardsComponent {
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
    titleFor = rowTitle;
}

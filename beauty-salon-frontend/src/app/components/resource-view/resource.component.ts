import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ResourceDataService } from '../../services/resource-data.service';
import { AuthService } from '../../services/auth.service';
import { Row } from '../../models/resource.model';
import { errorText } from '../../utils/api-error';
import { Field, Resource } from '../../models/resource.model';
import { statuses } from '../../config/form-fields.config';
import { formatValue } from '../../utils/row-format';
import { DataTableComponent } from '../data-table/data-table.component';
import { DataCardsComponent } from '../data-cards/data-cards.component';
import { RecordDialogComponent } from '../record-dialog/record-dialog.component';

@Component({
    selector: 'app-resource-view',
    standalone: true,
    imports: [CommonModule, FormsModule, DataTableComponent, DataCardsComponent, RecordDialogComponent],
    templateUrl: './resource.component.html',
    styleUrl: './resource.component.css'
})
export class ResourceComponent implements OnInit {
    private api = inject(ResourceDataService);
    auth = inject(AuthService);
    @Input({ required: true })
    config!: Resource;
    rows: Row[] = [];
    loading = false;
    busy = false;
    error = '';
    formError = '';
    message = '';
    search = '';
    statusFilter = '';
    minPrice: number | null = null;
    maxPrice: number | null = null;
    sortKey = '';
    direction = 1;
    view: 'table' | 'cards' = 'table';
    mode: 'create' | 'edit' | 'detail' | null = null;
    selected: Row | null = null;
    model: Row = {};
    fields: Field[] = [];
    lookups: Record<string, Row[]> = {};
    statuses = statuses;
    private version = 0;

    get canEdit() {
        return !!this.config.fields && this.auth.role === 'Admin';
    }

    get hasStatus() {
        return this.config.columns.some(c => c.kind === 'status');
    }

    get priceKey() {
        return this.config.columns.find(c => c.kind === 'money')?.key;
    }

    ngOnInit() {
        this.rows = [];
        this.search = '';
        this.statusFilter = '';
        this.minPrice = null;
        this.maxPrice = null;
        this.sortKey = this.config.columns[0].key;
        this.direction = 1;
        this.mode = null;
        this.selected = null;
        this.error = '';
        this.message = '';
        this.busy = false;
        this.load();
    }

    async load() {
        const v = ++this.version;
        this.loading = true;
        this.error = '';
        try {
            const rows = await firstValueFrom(this.api.list(this.config.path));
            if (v === this.version)
                this.rows = rows;
        }
        catch (e: any) {
            if (v === this.version)
                this.error = errorText(e);
        }
        finally {
            if (v === this.version)
                this.loading = false;
        }
    }

    get filtered() {
        const q = this.search.trim().toLocaleLowerCase('ru');
        const key = this.priceKey;
        return this.rows.filter(r => !q || this.config.columns.some(c => this.format(r, c).toLocaleLowerCase('ru').includes(q)))
            .filter(r => !this.statusFilter || r['status'] === this.statusFilter)
            .filter(r => !key || ((this.minPrice === null || +r[key] >= this.minPrice) && (this.maxPrice === null || +r[key] <= this.maxPrice)))
            .sort((a, b) => {
            const x = a[this.sortKey], y = b[this.sortKey];
            return this.direction * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'ru', { numeric: true }));
        });
    }
    format = formatValue;

    sort(key: string) {
        if (this.sortKey === key)
            this.direction *= -1;
        else {
            this.sortKey = key;
            this.direction = 1;
        }
    }

    reset() {
        this.search = '';
        this.statusFilter = '';
        this.minPrice = null;
        this.maxPrice = null;
    }

    close() {
        if (this.busy)
            return;
        this.mode = null;
        this.selected = null;
        this.formError = '';
    }

    async open(mode: 'create' | 'edit' | 'detail', row?: Row) {
        if (this.busy)
            return;
        const v = this.version;
        this.error = '';
        this.formError = '';
        this.message = '';
        this.busy = true;
        try {
            this.selected = row ? await firstValueFrom(this.api.get(this.config.path, row['id'])) : null;
            if (v !== this.version)
                return;
            this.fields = (mode === 'create' ? this.config.createFields || this.config.fields : this.config.fields) || [];
            if (mode === 'create' && this.config.path === 'appointments')
                this.fields = this.fields.map(f => f.key === 'status' ? { ...f, options: statuses.filter(s => s.value === 'Scheduled') } : f);
            this.lookups = {};
            if (mode !== 'detail') {
                const entries = await Promise.all(this.fields.filter(f => f.lookup).map(async (f) => [f.lookup!, await firstValueFrom(this.api.list(f.lookup!))] as const));
                if (v !== this.version)
                    return;
                this.lookups = Object.fromEntries(entries);
                this.model = Object.fromEntries(this.fields.map(f => [f.key, this.selected?.[f.key] ?? f.initial ?? (f.lookup || f.options ? null : '')]));
                if (this.model['dateTime'])
                    this.model['dateTime'] = String(this.model['dateTime']).slice(0, 16);
            }
            this.mode = mode;
        }
        catch (e: any) {
            if (v === this.version)
                this.error = errorText(e);
        }
        finally {
            if (v === this.version)
                this.busy = false;
        }
    }

    async save(form: NgForm) {
        if (form.invalid || this.busy || !this.canEdit)
            return;
        const body: Row = {};
        this.formError = '';
        for (const f of this.fields) {
            let value = this.model[f.key];
            if (f.type === 'number' || f.lookup) {
                if (value === null || value === '') {
                    this.formError = 'Заполните поле «' + f.label + '».';
                    return;
                }
                value = Number(value);
                if (!Number.isFinite(value) || (f.step === '1' && !Number.isInteger(value)) || (f.step === '0.01' && Math.abs(value * 100 - Math.round(value * 100)) > 0.00001)) {
                    this.formError = 'Проверьте число в поле «' + f.label + '».';
                    return;
                }
            }
            else if (typeof value === 'string' && f.type !== 'password')
                value = value.trim();
            if (value === '') {
                this.formError = 'Заполните поле «' + f.label + '».';
                return;
            }
            body[f.key] = value;
        }
        if (this.config.path === 'appointments') {
            const start = new Date(body['dateTime']).getTime();
            if (!Number.isFinite(start)) {
                this.formError = 'Укажите дату и время.';
                return;
            }
            if (body['status'] === 'Scheduled' && start <= Date.now()) {
                this.formError = 'Запланированная запись должна быть в будущем.';
                return;
            }
            if (body['status'] === 'Completed' && start + body['duration'] * 60000 > Date.now()) {
                this.formError = 'Нельзя завершить запись до окончания услуги.';
                return;
            }
        }
        this.busy = true;
        const v = this.version;
        try {
            if (this.mode === 'edit')
                await firstValueFrom(this.api.update(this.config.path, this.selected!['id'], body));
            else
                await firstValueFrom(this.api.create(this.config.path, body));
            if (v !== this.version)
                return;
            this.mode = null;
            this.selected = null;
            this.message = 'Данные успешно сохранены.';
            await this.load();
        }
        catch (e: any) {
            if (v === this.version)
                this.formError = errorText(e);
        }
        finally {
            this.busy = false;
        }
    }

    async remove(row: Row) {
        if (!this.canEdit || this.busy || !confirm(`Удалить запись #${row['id']}?`))
            return;
        this.error = '';
        this.message = '';
        this.busy = true;
        try {
            await firstValueFrom(this.api.remove(this.config.path, row['id']));
            this.message = 'Запись удалена.';
            await this.load();
        }
        catch (e: any) {
            this.error = errorText(e);
        }
        finally {
            this.busy = false;
        }
    }
}

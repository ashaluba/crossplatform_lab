import { Role } from './auth.model';

export interface Column {
    key: string;
    label: string;
    kind?: 'money' | 'date' | 'status';
}
export interface Field {
    key: string;
    label: string;
    type?: string;
    maxLength?: number;
    minLength?: number;
    min?: number;
    max?: number;
    step?: string;
    options?: {
        value: string | number;
        label: string;
    }[];
    lookup?: string;
    initial?: string | number;
}
export interface Resource {
    path: string;
    title: string;
    subtitle: string;
    icon: string;
    columns: Column[];
    fields?: Field[];
    createFields?: Field[];
    roles?: Role[];
    report?: boolean;
}
export type Row = Record<string, any>;

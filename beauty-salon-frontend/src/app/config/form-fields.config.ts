import { Column, Field } from '../models/resource.model';

export const identityFields: Field[] = [
    {
        key: 'firstName',
        label: 'Имя',
        maxLength: 100
    },
    {
        key: 'lastName',
        label: 'Фамилия',
        maxLength: 100
    }
];

export const phoneField: Field = {
    key: 'phone',
    label: 'Телефон',
    type: 'tel',
    maxLength: 20
};

export const credentialsFields: Field[] = [
    {
        key: 'email',
        label: 'Email',
        type: 'email'
    },
    {
        key: 'password',
        label: 'Пароль',
        type: 'password',
        minLength: 8
    }
];

export const people = [...identityFields, phoneField];

export const peopleColumns: Column[] = [
    { key: 'id', label: 'ID' },
    { key: 'firstName', label: 'Имя' },
    { key: 'lastName', label: 'Фамилия' },
    { key: 'phone', label: 'Телефон' }
];

export const statuses = [
    { value: 'Scheduled', label: 'Запланирована' },
    { value: 'Completed', label: 'Завершена' },
    { value: 'Cancelled', label: 'Отменена' }
];

export const price = {
    type: 'number',
    min: 0,
    max: 99999999.99,
    step: '0.01',
    initial: 0
};

import { Resource } from '../models/resource.model';
import { statuses, price, peopleColumns, people, credentialsFields } from './form-fields.config';

export const appointmentsConfig: Resource = {
    path: 'appointments',
    title: 'Записи',
    subtitle: 'Расписание посещений и статусы записей',
    icon: '◷',
    roles: ['Admin', 'Employee', 'Client'],
    columns: [
        { key: 'id', label: 'ID' },
        {
            key: 'dateTime',
            label: 'Дата и время',
            kind: 'date'
        },
        { key: 'clientName', label: 'Клиент' },
        { key: 'employeeName', label: 'Мастер' },
        { key: 'serviceName', label: 'Услуга' },
        { key: 'duration', label: 'Минуты' },
        {
            key: 'price',
            label: 'Стоимость',
            kind: 'money'
        },
        {
            key: 'status',
            label: 'Статус',
            kind: 'status'
        }
    ],
    fields: [
        {
            key: 'clientId',
            label: 'Клиент',
            lookup: 'clients'
        },
        {
            key: 'employeeId',
            label: 'Мастер',
            lookup: 'employees'
        },
        {
            key: 'serviceId',
            label: 'Услуга',
            lookup: 'services'
        },
        {
            key: 'dateTime',
            label: 'Дата и время',
            type: 'datetime-local'
        },
        {
            key: 'duration',
            label: 'Длительность, мин',
            type: 'number',
            min: 1,
            max: 2147483647,
            step: '1',
            initial: 60
        },
        {
            key: 'price',
            label: 'Стоимость',
            ...price
        },
        {
            key: 'status',
            label: 'Статус',
            options: statuses,
            initial: 'Scheduled'
        }
    ]
};

export const appointmentsWithDetailsConfig: Resource = {
    path: 'reports/appointments-with-details',
    title: 'Отчёт по записям',
    subtitle: 'Детализация всех посещений',
    icon: '▤',
    report: true,
    roles: ['Admin'],
    columns: [
        { key: 'id', label: 'ID' },
        {
            key: 'dateTime',
            label: 'Дата и время',
            kind: 'date'
        },
        { key: 'client', label: 'Клиент' },
        { key: 'employee', label: 'Мастер' },
        { key: 'service', label: 'Услуга' },
        {
            key: 'price',
            label: 'Стоимость',
            kind: 'money'
        },
        {
            key: 'status',
            label: 'Статус',
            kind: 'status'
        }
    ]
};

export const clientsConfig: Resource = {
    path: 'clients',
    title: 'Клиенты',
    subtitle: 'Клиентская база салона',
    icon: '♧',
    columns: peopleColumns,
    fields: people,
    roles: ['Admin', 'Employee']
};

export const clientsByAppointmentsConfig: Resource = {
    path: 'reports/clients-by-appointments',
    title: 'Активность клиентов',
    subtitle: 'Количество записей по каждому клиенту',
    icon: '▥',
    report: true,
    roles: ['Admin'],
    columns: [
        { key: 'client', label: 'Клиент' },
        { key: 'appointmentsCount', label: 'Количество записей' }
    ]
};

export const employeesConfig: Resource = {
    path: 'employees',
    title: 'Мастера',
    subtitle: 'Сотрудники салона и контактные данные',
    icon: '✿',
    columns: peopleColumns,
    fields: people,
    createFields: [...people, ...credentialsFields]
};

export const servicesConfig: Resource = {
    path: 'services',
    title: 'Услуги',
    subtitle: 'Каталог услуг салона и их стоимость',
    icon: '✦',
    columns: [
        { key: 'id', label: 'ID' },
        { key: 'serviceName', label: 'Название услуги' },
        {
            key: 'basePrice',
            label: 'Стоимость',
            kind: 'money'
        }
    ],
    fields: [
        {
            key: 'serviceName',
            label: 'Название услуги',
            maxLength: 150
        },
        {
            key: 'basePrice',
            label: 'Базовая стоимость',
            ...price
        }
    ]
};

export const servicesSummaryConfig: Resource = {
    path: 'reports/services-summary',
    title: 'Отчёт по услугам',
    subtitle: 'Стоимость услуг и количество записей',
    icon: '▥',
    report: true,
    columns: [
        { key: 'id', label: 'ID' },
        { key: 'serviceName', label: 'Услуга' },
        {
            key: 'basePrice',
            label: 'Стоимость',
            kind: 'money'
        },
        { key: 'appointmentsCount', label: 'Количество записей' }
    ]
};

export const resources = [
    servicesConfig,
    employeesConfig,
    clientsConfig,
    appointmentsConfig,
    servicesSummaryConfig,
    appointmentsWithDetailsConfig,
    clientsByAppointmentsConfig
];

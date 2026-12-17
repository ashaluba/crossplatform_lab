export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Cancelled';
export interface Appointment {
    id: number;
    clientId: number;
    employeeId: number;
    serviceId: number;
    dateTime: string;
    duration: number;
    price: number;
    status: AppointmentStatus;
    clientName: string;
    employeeName: string;
    serviceName: string;
}
export interface Client {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
}
export interface Employee {
    id: number;
    userId: number;
    firstName: string;
    lastName: string;
    phone: string;
}
export interface ServicesSummary {
    id: number;
    serviceName: string;
    basePrice: number;
    appointmentsCount: number;
}
export interface AppointmentsWithDetails {
    id: number;
    dateTime: string;
    client: string;
    employee: string;
    service: string;
    price: number;
    status: string;
}
export interface ClientsByAppointments {
    client: string;
    appointmentsCount: number;
}
export interface SalonService {
    id: number;
    serviceName: string;
    basePrice: number;
}

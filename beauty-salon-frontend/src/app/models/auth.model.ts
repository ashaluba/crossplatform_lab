export type Role = 'Admin' | 'Employee' | 'Client';
export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
}
export interface Session {
    token: string;
    user: User;
    profileId?: number;
}

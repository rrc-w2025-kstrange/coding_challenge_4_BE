export interface ProjectCreateRequest {
    name: string;
    date: Date; 
    capacity: number;
    registrationCount?: number;
    status?: string;
    category?: string;
}
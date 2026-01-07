
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  HOSPITAL_ADMIN = 'HOSPITAL_ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  PATIENT = 'PATIENT',
  PHARMACIST = 'PHARMACIST',
  LAB_TECH = 'LAB_TECH',
  RECEPTIONIST = 'RECEPTIONIST',
  BILLING = 'BILLING'
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  hospital_id?: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: UserRole[];
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

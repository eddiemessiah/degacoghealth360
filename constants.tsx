
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  ClipboardList, 
  Pill, 
  FlaskConical, 
  Calendar, 
  CreditCard, 
  ShieldCheck, 
  Settings,
  HeartPulse,
  History
} from 'lucide-react';
import { UserRole, NavItem } from './types';

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: 'Overview',
    path: '/dashboard',
    icon: 'LayoutDashboard',
    roles: Object.values(UserRole)
  },
  {
    label: 'User Management',
    path: '/users',
    icon: 'Users',
    roles: [UserRole.SUPER_ADMIN, UserRole.HOSPITAL_ADMIN]
  },
  {
    label: 'Clinical Records',
    path: '/clinical',
    icon: 'HeartPulse',
    roles: [UserRole.DOCTOR, UserRole.NURSE, UserRole.SUPER_ADMIN]
  },
  {
    label: 'Appointments',
    path: '/appointments',
    icon: 'Calendar',
    roles: [UserRole.DOCTOR, UserRole.NURSE, UserRole.PATIENT, UserRole.RECEPTIONIST]
  },
  {
    label: 'Pharmacy',
    path: '/pharmacy',
    icon: 'Pill',
    roles: [UserRole.PHARMACIST, UserRole.DOCTOR, UserRole.SUPER_ADMIN]
  },
  {
    label: 'Laboratory',
    path: '/lab',
    icon: 'FlaskConical',
    roles: [UserRole.LAB_TECH, UserRole.DOCTOR, UserRole.SUPER_ADMIN]
  },
  {
    label: 'Billing & Invoices',
    path: '/billing',
    icon: 'CreditCard',
    roles: [UserRole.BILLING, UserRole.PATIENT, UserRole.HOSPITAL_ADMIN]
  },
  {
    label: 'My Health History',
    path: '/history',
    icon: 'History',
    roles: [UserRole.PATIENT]
  },
  {
    label: 'System Settings',
    path: '/settings',
    icon: 'Settings',
    roles: [UserRole.SUPER_ADMIN, UserRole.HOSPITAL_ADMIN]
  }
];

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: 'System Administrator',
  [UserRole.HOSPITAL_ADMIN]: 'Hospital Administrator',
  [UserRole.DOCTOR]: 'Medical Practitioner',
  [UserRole.NURSE]: 'Nursing Staff',
  [UserRole.PATIENT]: 'Patient Portal',
  [UserRole.PHARMACIST]: 'Pharmacist',
  [UserRole.LAB_TECH]: 'Lab Technician',
  [UserRole.RECEPTIONIST]: 'Reception Desk',
  [UserRole.BILLING]: 'Billing Officer'
};

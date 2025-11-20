import { Staff, Shift, CreateStaffInput, CreateShiftInput } from './types';

export function validateStaff(data: CreateStaffInput): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.name || data.name.trim().length === 0) {
    errors.push('Name is required');
  }
  if (!data.department || data.department.trim().length === 0) {
    errors.push('Department is required');
  }
  if (!data.role || data.role.trim().length === 0) {
    errors.push('Role is required');
  }
  if (!data.contact || data.contact.trim().length === 0) {
    errors.push('Contact is required');
  }
  if (data.contact && !isValidEmail(data.contact) && !isValidPhone(data.contact)) {
    errors.push('Contact must be a valid email or phone number');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateShift(data: CreateShiftInput): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.date) {
    errors.push('Date is required');
  }
  if (!data.startTime) {
    errors.push('Start time is required');
  }
  if (!data.endTime) {
    errors.push('End time is required');
  }
  if (data.startTime && data.endTime && data.startTime >= data.endTime) {
    errors.push('Start time must be before end time');
  }
  if (!data.staffId) {
    errors.push('Staff member is required');
  }
  if (!data.department) {
    errors.push('Department is required');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

export function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function isValidPhone(phone: string): boolean {
  const re = /^[0-9\-\+\(\)\s]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

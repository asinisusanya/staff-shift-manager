import { Staff, Shift, CreateStaffInput, CreateShiftInput, ShiftConflict } from './types';

const API_BASE = '/api';

// Staff API
export async function getStaff(page: number = 1, limit: number = 10, search?: string): Promise<any> {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', limit.toString());
  if (search) params.append('search', search);
  
  const res = await fetch(`${API_BASE}/staff?${params}`);
  if (!res.ok) throw new Error('Failed to fetch staff');
  return res.json();
}

export async function getStaffById(id: string): Promise<Staff> {
  const res = await fetch(`${API_BASE}/staff/${id}`);
  if (!res.ok) throw new Error('Failed to fetch staff');
  return res.json();
}

export async function createStaff(data: CreateStaffInput): Promise<Staff> {
  const res = await fetch(`${API_BASE}/staff`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create staff');
  return res.json();
}

export async function updateStaff(id: string, data: Partial<CreateStaffInput>): Promise<Staff> {
  const res = await fetch(`${API_BASE}/staff/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update staff');
  return res.json();
}

export async function deleteStaff(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/staff/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete staff');
}

// Shifts API
export async function getShifts(startDate?: string, endDate?: string): Promise<Shift[]> {
  const params = new URLSearchParams();
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  
  const res = await fetch(`${API_BASE}/shifts?${params}`);
  if (!res.ok) throw new Error('Failed to fetch shifts');
  return res.json();
}

export async function getShiftById(id: string): Promise<Shift> {
  const res = await fetch(`${API_BASE}/shifts/${id}`);
  if (!res.ok) throw new Error('Failed to fetch shift');
  return res.json();
}

export async function createShift(data: CreateShiftInput): Promise<Shift> {
  const res = await fetch(`${API_BASE}/shifts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create shift');
  return res.json();
}

export async function updateShift(id: string, data: Partial<CreateShiftInput>): Promise<Shift> {
  const res = await fetch(`${API_BASE}/shifts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update shift');
  return res.json();
}

export async function deleteShift(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/shifts/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete shift');
}

export async function getShiftConflicts(): Promise<ShiftConflict[]> {
  const res = await fetch(`${API_BASE}/shifts/conflicts`);
  if (!res.ok) throw new Error('Failed to fetch conflicts');
  return res.json();
}

export async function getDashboardMetrics(): Promise<any> {
  const res = await fetch(`${API_BASE}/dashboard`);
  if (!res.ok) throw new Error('Failed to fetch dashboard metrics');
  return res.json();
}

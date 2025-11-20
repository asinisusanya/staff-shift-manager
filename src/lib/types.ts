export interface Staff {
  id: string;
  name: string;
  department: string;
  role: string;
  contact: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface Shift {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  staffId: string;
  department: string;
  staff?: Staff;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStaffInput {
  name: string;
  department: string;
  role: string;
  contact: string;
  status?: string;
}

export interface CreateShiftInput {
  date: string;
  startTime: string;
  endTime: string;
  staffId: string;
  department: string;
}

export interface ShiftConflict {
  staffId: string;
  date: string;
  shifts: Shift[];
}

export interface DashboardMetrics {
  totalStaff: number;
  activeStaff: number;
  weeklyShifts: number;
  conflicts: number;
}

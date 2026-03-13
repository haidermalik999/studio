
export type Department = 
  | 'OPD'
  | 'EMERGENCY'
  | 'Indoor'
  | 'OT'
  | 'Gynae'
  | 'Labour Room'
  | 'IT'
  | 'Admin'
  | 'Office'
  | 'Others';

export type ShiftType = 'Morning' | 'Evening' | 'Night' | 'OFF';

export type StaffCategory = 
  | 'Consultants'
  | 'MO/WMO regular'
  | 'MO/WMO Lumpsump'
  | 'Medical Superintendent'
  | 'Charge Nurse'
  | 'Dispenser'
  | 'Computer Operator'
  | 'Admin officer'
  | 'Janitor'
  | 'Ward Servant'
  | 'Others';

export interface Staff {
  id: string;
  employeeName: string;
  cnic: string;
  designation: string;
  phoneNo: string;
  joiningDate?: string;
  email?: string;
  category: StaffCategory;
}

export interface Vacancy {
  id: string;
  designation: string;
  bps: string;
  sanctioned: number;
  filled: number;
  vacant: number;
}

export interface RosterEntry {
  date: string;
  day: string;
  assignments: {
    staffId: string;
    staffName: string;
    shift: ShiftType;
  }[];
}

export interface Roster {
  id: string;
  department: Department;
  month: number;
  year: number;
  entries: RosterEntry[];
  status: 'draft' | 'published';
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: 'admin' | 'staff';
  staffId?: string;
}

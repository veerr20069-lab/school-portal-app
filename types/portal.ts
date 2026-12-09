export type Role = 'admin' | 'student' | 'teacher' | 'parent';

export interface SchoolSettings {
  name: string;
  tagline: string;
  logoUrl: string;
  bannerUrl: string;
  accentColor: string;
  academicYear: string;
}

export interface FeeItem {
  id: string;
  category: string;
  amount: number;
  dueDate: string;
  frequency: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: string;
  content: string;
  author: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  rollNo: string;
  avatar: string;
  attendanceRate: number;
  grades?: { subject: string; teacher: string; grade: string; score: number }[];
  attendance?: { month: string; present: number; absent: number; percentage: number }[];
}

export interface TeacherProfile {
  id: string;
  name: string;
  employeeId: string;
  subject: string;
  classes: string;
  dutyAssignment: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  role: Role;
  subject: string;
  message: string;
  date: string;
  status: 'Open' | 'Resolved';
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'Holiday' | 'Exam' | 'Event' | 'Duty';
  description: string;
}

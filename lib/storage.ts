// lib/storage.ts - Professional Storage Service Layer
// Abstracts localStorage to allow easy migration to Supabase/Firebase later.

import { SchoolSettings, FeeItem, StudentProfile, Announcement, TeacherProfile, Complaint, CalendarEvent, Role } from '../types/portal';

const STORAGE_KEYS = {
  AUTH: 'portal_auth_v1',
} as const;

interface StoredData {
  settings: SchoolSettings;
  fees: FeeItem[];
  students: StudentProfile[];
  teachers: TeacherProfile[];
  announcements: Announcement[];
  complaints: Complaint[];
  calendar: CalendarEvent[];
}

export const StorageService = {
  // Initialize default data structure with robust mock data for 1500+ scale demo
  initialize(): StoredData {
    const defaults: StoredData = {
      settings: {
        name: "St. Andrew International Academy",
        tagline: "Excellence in Global Education",
        logoUrl: "https://cdn-icons-png.flaticon.com/128/3135/3135768.png",
        bannerUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000",
        accentColor: "#2563eb",
        academicYear: "2026-2027",
      },
      fees: [
        { id: "f1", category: "Tuition Fee (Q1)", amount: 1500, dueDate: "2026-04-10", frequency: "Quarterly", status: "Paid" },
        { id: "f2", category: "Library Fee", amount: 150, dueDate: "2026-04-15", frequency: "Annual", status: "Pending" },
        { id: "f3", category: "Laboratory Fee", amount: 300, dueDate: "2026-05-01", frequency: "Semi-Annual", status: "Pending" },
        { id: "f4", category: "Sports & Athletics", amount: 200, dueDate: "2026-05-15", frequency: "Annual", status: "Overdue" },
      ],
      students: [
        {
          id: "1",
          name: "Alex Morgan",
          grade: "12-A",
          rollNo: "SA12001",
          avatar: "",
          attendanceRate: 95,
          grades: [
            { subject: "Mathematics", teacher: "Dr. Sharma", grade: "A", score: 94 },
            { subject: "Physics", teacher: "Mr. Patel", grade: "A-", score: 89 },
            { subject: "Chemistry", teacher: "Ms. Gupta", grade: "B+", score: 85 },
            { subject: "English", teacher: "Mrs. Khan", grade: "A", score: 92 },
          ],
          attendance: [
            { month: "January", present: 20, absent: 2, percentage: 91 },
            { month: "February", present: 18, absent: 2, percentage: 90 },
            { month: "March", present: 22, absent: 1, percentage: 96 },
          ]
        },
        { id: "2", name: "Jamie Smith", grade: "12-A", rollNo: "SA12002", avatar: "", attendanceRate: 88 },
        { id: "3", name: "Taylor Johnson", grade: "12-A", rollNo: "SA12003", avatar: "", attendanceRate: 92 },
      ],
      teachers: [
        { id: "t1", name: "Dr. Sharma", employeeId: "EMP001", subject: "Mathematics", classes: "12-A, 11-B", dutyAssignment: "Morning Assembly Incharge" },
        { id: "t2", name: "Mr. Patel", employeeId: "EMP002", subject: "Physics", classes: "12-A, 10-C", dutyAssignment: "Exam Cell Coordinator" },
        { id: "t3", name: "Mrs. Khan", employeeId: "EMP003", subject: "English", classes: "9-A, 12-A", dutyAssignment: "Library Committee" },
      ],
      announcements: [
        { id: "a1", title: "Annual Sports Meet 2026", date: "2026-04-01", category: "Sports", content: "All students are requested to register for track and field events with their respective house captains.", author: "Principal" },
        { id: "a2", title: "Mid-Term Examination Schedule", date: "2026-04-10", category: "Academic", content: "Mid-term examinations will commence from May 5th, 2026. Timetable is available in the resource center.", author: "Exam Cell" },
      ],
      complaints: [
        { id: "c1", userId: "SA12001", userName: "Alex Morgan", role: "student", subject: "Library AC not working", message: "The air conditioning in the north reading room has been malfunctioning for two days.", date: "2026-04-02", status: "Open" }
      ],
      calendar: [
        { id: "cal1", title: "Spring Break", date: "2026-04-15", type: "Holiday", description: "School closed for spring break." },
        { id: "cal2", title: "Science Exhibition", date: "2026-04-22", type: "Event", description: "Annual science and technology showcase." }
      ]
    };

    if (typeof window === 'undefined') return defaults;

    try {
      const raw = localStorage.getItem('portal_data_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.settings && Array.isArray(parsed.fees)) {
          return {
            settings: parsed.settings,
            fees: parsed.fees,
            students: parsed.students || defaults.students,
            teachers: parsed.teachers || defaults.teachers,
            announcements: parsed.announcements || defaults.announcements,
            complaints: parsed.complaints || defaults.complaints,
            calendar: parsed.calendar || defaults.calendar,
          };
        }
      }
    } catch (e) {
      console.error("Storage read failed, using defaults:", e);
    }
    return defaults;
  },

  // Atomic save with validation
  save(data: StoredData): boolean {
    if (typeof window === 'undefined') return false;

    try {
      if (!data.settings || !Array.isArray(data.fees)) {
        throw new Error("Invalid data structure");
      }
      localStorage.setItem('portal_data_v2', JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Storage write failed:", e);
      return false;
    }
  },

  getAuth() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  setAuth(auth: { role: Role; userId: string } | null) {
    if (typeof window === 'undefined') return;
    if (auth) localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(auth));
    else localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  clearAll() {
    if (typeof window === 'undefined') return;
    Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
    localStorage.removeItem('portal_data_v2');
  }
};

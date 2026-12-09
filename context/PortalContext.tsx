// context/PortalContext.tsx - Enterprise Grade State Management
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { SchoolSettings, FeeItem, StudentProfile, Announcement, TeacherProfile, Complaint, CalendarEvent, Role } from '../types/portal';
import { StorageService } from '../lib/storage';

interface PortalContextType {
  settings: SchoolSettings;
  fees: FeeItem[];
  students: StudentProfile[];
  teachers: TeacherProfile[];
  announcements: Announcement[];
  complaints: Complaint[];
  calendar: CalendarEvent[];
  currentRole: Role | null;
  currentUserId: string | null;
  currentStudent: StudentProfile | null;
  currentTeacher: TeacherProfile | null;
  isLoading: boolean;
  login: (role: Role, userId: string) => void;
  logout: () => void;
  updateSettings: (settings: SchoolSettings) => void;
  addFee: (fee: FeeItem) => void;
  updateFee: (id: string, updates: Partial<FeeItem>) => void;
  deleteFee: (id: string) => void;
  addStudent: (student: StudentProfile) => void;
  updateStudent: (id: string, updates: Partial<StudentProfile>) => void;
  addTeacher: (teacher: TeacherProfile) => void;
  updateTeacher: (id: string, updates: Partial<TeacherProfile>) => void;
  deleteTeacher: (id: string) => void;
  addAnnouncement: (announcement: Announcement) => void;
  addComplaint: (complaint: Complaint) => void;
  updateComplaint: (id: string, updates: Partial<Complaint>) => void;
  addCalendarEvent: (event: CalendarEvent) => void;
  deleteCalendarEvent: (id: string) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<SchoolSettings>({
    name: "St. Andrew International Academy",
    tagline: "Excellence in Global Education",
    logoUrl: "https://cdn-icons-png.flaticon.com/128/3135/3135768.png",
    bannerUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000",
    accentColor: "#2563eb",
    academicYear: "2026-2027",
  });
  const [fees, setFees] = useState<FeeItem[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [calendar, setCalendar] = useState<CalendarEvent[]>([]);
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // Compute current student from roll number
  const currentStudent = (currentRole === 'student' || currentRole === 'parent')
    ? students.find(s => s.rollNo === currentUserId) || null
    : null;

  // Compute current teacher from employeeId
  const currentTeacher = currentRole === 'teacher'
    ? teachers.find(t => t.employeeId === currentUserId) || null
    : null;

  // Load data once on mount
  useEffect(() => {
    const data = StorageService.initialize();
    setSettings(data.settings);
    setFees(data.fees);
    setStudents(data.students);
    setTeachers(data.teachers);
    setAnnouncements(data.announcements);
    setComplaints(data.complaints);
    setCalendar(data.calendar);

    const auth = StorageService.getAuth();
    if (auth) {
      setCurrentRole(auth.role);
      setCurrentUserId(auth.userId);
    }
    setIsLoading(false);
  }, []);

  // Persist helper - includes all data arrays
  const persist = useCallback(() => {
    StorageService.save({ settings, fees, students, teachers, announcements, complaints, calendar });
  }, [settings, fees, students, teachers, announcements, complaints, calendar]);

  // Settings
  const updateSettings = useCallback((newSettings: SchoolSettings) => {
    setSettings(newSettings);
    persist();
  }, [persist]);

  // Fees
  const addFee = useCallback((fee: FeeItem) => {
    setFees(prev => [...prev, fee]);
    persist();
  }, [persist]);

  const updateFee = useCallback((id: string, updates: Partial<FeeItem>) => {
    setFees(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
    persist();
  }, [persist]);

  const deleteFee = useCallback((id: string) => {
    setFees(prev => prev.filter(f => f.id !== id));
    persist();
  }, [persist]);

  // Students
  const addStudent = useCallback((student: StudentProfile) => {
    setStudents(prev => [...prev, student]);
    persist();
  }, [persist]);

  const updateStudent = useCallback((id: string, updates: Partial<StudentProfile>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    persist();
  }, [persist]);

  // Teachers
  const addTeacher = useCallback((teacher: TeacherProfile) => {
    setTeachers(prev => [...prev, teacher]);
    persist();
  }, [persist]);

  const updateTeacher = useCallback((id: string, updates: Partial<TeacherProfile>) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    persist();
  }, [persist]);

  const deleteTeacher = useCallback((id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
    persist();
  }, [persist]);

  // Announcements
  const addAnnouncement = useCallback((announcement: Announcement) => {
    setAnnouncements(prev => [announcement, ...prev]);
    persist();
  }, [persist]);

  // Complaints
  const addComplaint = useCallback((complaint: Complaint) => {
    setComplaints(prev => [complaint, ...prev]);
    persist();
  }, [persist]);

  const updateComplaint = useCallback((id: string, updates: Partial<Complaint>) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    persist();
  }, [persist]);

  // Calendar
  const addCalendarEvent = useCallback((event: CalendarEvent) => {
    setCalendar(prev => [event, ...prev]);
    persist();
  }, [persist]);

  const deleteCalendarEvent = useCallback((id: string) => {
    setCalendar(prev => prev.filter(e => e.id !== id));
    persist();
  }, [persist]);

  // Auth
  const login = useCallback((role: Role, userId: string) => {
    setCurrentRole(role);
    setCurrentUserId(userId);
    StorageService.setAuth({ role, userId });
  }, []);

  const logout = useCallback(() => {
    setCurrentRole(null);
    setCurrentUserId(null);
    StorageService.setAuth(null);
  }, []);

  return (
    <PortalContext.Provider value={{
      settings, fees, students, teachers, announcements, complaints, calendar,
      currentRole, currentUserId, currentStudent, currentTeacher, isLoading,
      login, logout,
      updateSettings, addFee, updateFee, deleteFee,
      addStudent, updateStudent,
      addTeacher, updateTeacher, deleteTeacher,
      addAnnouncement,
      addComplaint, updateComplaint,
      addCalendarEvent, deleteCalendarEvent
    }}>
      {children}
    </PortalContext.Provider>
  );
}

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) throw new Error("usePortal must be used within a PortalProvider");
  return context;
};

// components/shared/ExportTools.tsx - Professional Excel/CSV Export
"use client";

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  grade: string;
  attendanceRate: number;
  attendance?: Array<{ month: string; present: number; absent: number; percentage: number }>;
  grades?: Array<{ subject: string; teacher: string; grade: string; score: number }>;
}

export interface GradeRecord {
  studentId: string;
  studentName: string;
  subject: string;
  teacher: string;
  grade: string;
  score: number;
}

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  month: string;
  present: number;
  absent: number;
  percentage: number;
}

export interface FeeItem {
  id: string;
  category: string;
  amount: number;
  dueDate: string;
  frequency: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface TeacherProfile {
  id: string;
  name: string;
  employeeId: string;
  subject: string;
  classes: string;
  dutyAssignment: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'Holiday' | 'Exam' | 'Event' | 'Duty';
  description: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  role: string;
  subject: string;
  message: string;
  date: string;
  status: 'Open' | 'In Progress' | 'Resolved';
}

export interface ExportToolsProps {
  students?: Student[];
  fees?: FeeItem[];
  teachers?: TeacherProfile[];
  events?: CalendarEvent[];
  complaints?: Complaint[];
  grades?: GradeRecord[];
  attendance?: AttendanceRecord[];
  title?: string;
  filename?: string;
}

export function ExportTools({ students, fees, teachers, events, complaints, grades, attendance, title = "Export Data", filename = "export" }: ExportToolsProps) {
  const exportToCSV = (headers: string[], rows: string[][], customFilename?: string) => {
    let csvContent = "data:text/csv;charset=utf-8,"
      + headers.join(",") + "\n"
      + rows.map(e => e.map(cell => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${customFilename || filename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportStudents = () => {
    if (!students || students.length === 0) return;
    const headers = ["Roll No", "Student Name", "Grade", "Attendance %"];
    const rows = students.map(s => [s.rollNo, s.name, s.grade, `${s.attendanceRate}%`]);
    exportToCSV(headers, rows, "student_roster");
  };

  const handleExportFees = () => {
    if (!fees || fees.length === 0) return;
    const headers = ["Category", "Amount", "Due Date", "Frequency", "Status"];
    const rows = fees.map(f => [f.category, `$${f.amount}`, f.dueDate, f.frequency, f.status]);
    exportToCSV(headers, rows, "fee_structure");
  };

  const handleExportTeachers = () => {
    if (!teachers || teachers.length === 0) return;
    const headers = ["Employee ID", "Name", "Subject", "Classes", "Duty Assignment"];
    const rows = teachers.map(t => [t.employeeId, t.name, t.subject, t.classes, t.dutyAssignment]);
    exportToCSV(headers, rows, "teacher_directory");
  };

  const handleExportEvents = () => {
    if (!events || events.length === 0) return;
    const headers = ["Date", "Event", "Type", "Description"];
    const rows = events.map(e => [e.date, e.title, e.type, e.description]);
    exportToCSV(headers, rows, "academic_calendar");
  };

  const handleExportComplaints = () => {
    if (!complaints || complaints.length === 0) return;
    const headers = ["Date", "User", "Role", "Subject", "Status", "Message"];
    const rows = complaints.map(c => [c.date, c.userName, c.role, c.subject, c.status, c.message]);
    exportToCSV(headers, rows, "complaints_report");
  };

  const handleExportGrades = () => {
    if (!grades || grades.length === 0) return;
    const headers = ["Student ID", "Student Name", "Subject", "Teacher", "Grade", "Score"];
    const rows = grades.map(g => [g.studentId, g.studentName, g.subject, g.teacher, g.grade, `${g.score}%`]);
    exportToCSV(headers, rows, "grade_report");
  };

  const handleExportAttendance = () => {
    if (!attendance || attendance.length === 0) return;
    const headers = ["Student ID", "Student Name", "Month", "Present", "Absent", "Percentage"];
    const rows = attendance.map(a => [a.studentId, a.studentName, a.month, a.present.toString(), a.absent.toString(), `${a.percentage}%`]);
    exportToCSV(headers, rows, "attendance_report");
  };

  const buttons = [];
  if (students && students.length > 0) {
    buttons.push(
      <button key="students" onClick={handleExportStudents} className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        Students
      </button>
    );
  }
  if (fees && fees.length > 0) {
    buttons.push(
      <button key="fees" onClick={handleExportFees} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Fees
      </button>
    );
  }
  if (teachers && teachers.length > 0) {
    buttons.push(
      <button key="teachers" onClick={handleExportTeachers} className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
        Teachers
      </button>
    );
  }
  if (events && events.length > 0) {
    buttons.push(
      <button key="events" onClick={handleExportEvents} className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        Calendar
      </button>
    );
  }
  if (complaints && complaints.length > 0) {
    buttons.push(
      <button key="complaints" onClick={handleExportComplaints} className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        Complaints
      </button>
    );
  }
  if (grades && grades.length > 0) {
    buttons.push(
      <button key="grades" onClick={handleExportGrades} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        Grades
      </button>
    );
  }
  if (attendance && attendance.length > 0) {
    buttons.push(
      <button key="attendance" onClick={handleExportAttendance} className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Attendance
      </button>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm mb-6">
      <h3 className="font-semibold mb-4">{title}</h3>
      <div className="flex gap-3 flex-wrap">
        {buttons}
      </div>
    </div>
  );
}
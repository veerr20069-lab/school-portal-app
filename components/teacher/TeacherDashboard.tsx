// components/teacher/TeacherDashboard.tsx - Professional Teacher Portal
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { DataTable } from "../shared/DataTable";
import { ExportTools } from "../shared/ExportTools";
import { StudentProfile, TeacherProfile } from "../../types/portal";

// Helper function to calculate letter grade from score
const calculateGrade = (score: number): string => {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 50) return 'C-';
  return 'F';
};

interface TeacherDashboardProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function TeacherDashboard({ activeTab: externalActiveTab, onTabChange: externalOnTabChange }: TeacherDashboardProps) {
  const { students, fees, updateStudent, addAnnouncement, currentTeacher } = usePortal();
  const [internalActiveTab, setInternalActiveTab] = useState<'attendance' | 'grades' | 'homework' | 'classlist' | 'calendar'>('attendance');
  const [showHomeworkForm, setShowHomeworkForm] = useState(false);
  const [homeworkData, setHomeworkData] = useState({ title: '', subject: '', dueDate: '', description: '' });

  // Sync with external tab state
  const activeTab = externalActiveTab || internalActiveTab;
  const onTabChange = externalOnTabChange || setInternalActiveTab;

  // Keep internal state in sync
  if (externalActiveTab && externalActiveTab !== internalActiveTab) {
    setInternalActiveTab(externalActiveTab as any);
  }

  // Mock class list (in reality filtered by teacher's assigned classes)
  const myStudents = students.length > 0 ? students : [
    { id: "1", name: "Alex Morgan", grade: "12-A", rollNo: "SA12001", avatar: "", attendanceRate: 95 },
    { id: "2", name: "Jamie Smith", grade: "12-A", rollNo: "SA12002", avatar: "", attendanceRate: 88 },
    { id: "3", name: "Taylor Johnson", grade: "12-A", rollNo: "SA12003", avatar: "", attendanceRate: 92 },
  ];

  // State for attendance and grades forms
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, string>>({});
  const [gradeRecords, setGradeRecords] = useState<Record<string, { score: number; grade: string }>>({});

  const attendanceColumns = [
    { key: "name", header: "Student Name" },
    { key: "rollNo", header: "Roll No" },
    { key: "status", header: "Status", render: (r: any) => (
      <select
        value={attendanceRecords[r.id] || 'Present'}
        onChange={(e) => { e.stopPropagation(); setAttendanceRecords(prev => ({ ...prev, [r.id]: e.target.value })); }}
        className="px-2 py-1 text-sm border border-slate-300 rounded"
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Late">Late</option>
      </select>
    )},
  ];

  const gradeColumns = [
    { key: "name", header: "Student Name" },
    { key: "rollNo", header: "Roll No" },
    { key: "subject", header: "Subject" },
    { key: "score", header: "Score", render: (r: any) => (
      <input type="number" value={gradeRecords[r.id]?.score || 0} onChange={(e) => { e.stopPropagation(); setGradeRecords(prev => ({ ...prev, [r.id]: { ...prev[r.id], score: Number(e.target.value) } })); }} className="w-20 px-2 py-1 text-sm border border-slate-300 rounded" min="0" max="100" />
    )},
    { key: "grade", header: "Grade", render: (r: any) => (
      <input type="text" value={gradeRecords[r.id]?.grade || ''} onChange={(e) => { e.stopPropagation(); setGradeRecords(prev => ({ ...prev, [r.id]: { ...prev[r.id], grade: e.target.value } })); }} className="w-20 px-2 py-1 text-sm border border-slate-300 rounded" />
    )},
  ];

  const handleHomeworkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const announcement = {
      id: Date.now().toString(),
      title: `Homework: ${homeworkData.title}`,
      date: new Date().toISOString().split('T')[0],
      category: "Homework",
      content: homeworkData.description,
      author: "Teacher",
    };
    addAnnouncement(announcement);
    setShowHomeworkForm(false);
    setHomeworkData({ title: '', subject: '', dueDate: '', description: '' });
    alert("Homework assigned to class!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex gap-2 border-b border-slate-200 mb-4">
          {(['attendance', 'grades', 'homework', 'classlist', 'calendar'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Export Tools */}
        <ExportTools
          students={myStudents}
          grades={myStudents.flatMap(s => (s.grades || []).map(g => ({
            studentId: s.id,
            studentName: s.name,
            ...g
          })))}
          attendance={myStudents.flatMap(s => (s.attendance || []).map(a => ({
            studentId: s.id,
            studentName: s.name,
            ...a
          })))}
          title="Class Export Center"
          filename="class_records"
        />

        {activeTab === 'attendance' && (
          <div>
            <h3 className="font-medium mb-2">Mark Attendance for 12-A</h3>
            <DataTable
              data={myStudents.map(s => ({ ...s, id: s.id, status: attendanceRecords[s.id] || 'Present' }))}
              columns={attendanceColumns}
              pageSize={50}
              emptyMessage="No students in this class."
            />
            <button
              onClick={() => {
                // Save attendance to each student's profile
                myStudents.forEach(student => {
                  const status = attendanceRecords[student.id] || 'Present';
                  const present = status === 'Present' ? 1 : 0;
                  const absent = status === 'Absent' ? 1 : 0;
                  const late = status === 'Late' ? 1 : 0;

                  // Update student attendance array
                  const existingAttendance = student.attendance || [];
                  const month = new Date().toLocaleString('default', { month: 'long' });
                  const existingMonth = existingAttendance.find(a => a.month === month);

                  let updatedAttendance;
                  if (existingMonth) {
                    updatedAttendance = existingAttendance.map(a =>
                      a.month === month
                        ? {
                            ...a,
                            present: a.present + present,
                            absent: a.absent + absent,
                            percentage: Math.round(((a.present + present) / (a.present + a.absent + present + absent)) * 100)
                          }
                        : a
                    );
                  } else {
                    updatedAttendance = [...existingAttendance, {
                      month,
                      present,
                      absent,
                      percentage: present > 0 ? 100 : 0
                    }];
                  }

                  // Calculate overall attendance rate
                  const totalPresent = updatedAttendance.reduce((sum, a) => sum + a.present, 0);
                  const totalAbsent = updatedAttendance.reduce((sum, a) => sum + a.absent, 0);
                  const overallRate = totalPresent + totalAbsent > 0
                    ? Math.round((totalPresent / (totalPresent + totalAbsent)) * 100)
                    : 100;

                  updateStudent(student.id, {
                    attendance: updatedAttendance,
                    attendanceRate: overallRate
                  });
                });
                alert("Attendance saved successfully!");
              }}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >Save Attendance</button>
          </div>
        )}

        {activeTab === 'grades' && (
          <div>
            <h3 className="font-medium mb-2">Enter Grades for 12-A</h3>
            <DataTable
              data={myStudents.flatMap(s => [
                { ...s, id: `${s.id}-1`, subject: "Mathematics", score: gradeRecords[`${s.id}-1`]?.score || 0, grade: gradeRecords[`${s.id}-1`]?.grade || "" },
                { ...s, id: `${s.id}-2`, subject: "Physics", score: gradeRecords[`${s.id}-2`]?.score || 0, grade: gradeRecords[`${s.id}-2`]?.grade || "" },
              ])}
              columns={gradeColumns}
              pageSize={50}
              emptyMessage="No students in this class."
            />
            <button
              onClick={() => {
                // Save grades to each student's profile
                myStudents.forEach(student => {
                  const mathRecord = gradeRecords[`${student.id}-1`];
                  const physicsRecord = gradeRecords[`${student.id}-2`];

                  const existingGrades = student.grades || [];

                  if (mathRecord && mathRecord.score > 0) {
                    const existing = existingGrades.find(g => g.subject === "Mathematics");
                    const updatedGrades = existing
                      ? existingGrades.map(g => g.subject === "Mathematics" ? { subject: "Mathematics", teacher: currentTeacher?.name || "Teacher", grade: mathRecord.grade || calculateGrade(mathRecord.score), score: mathRecord.score } : g)
                      : [...existingGrades, { subject: "Mathematics", teacher: currentTeacher?.name || "Teacher", grade: mathRecord.grade || calculateGrade(mathRecord.score), score: mathRecord.score }];
                    updateStudent(student.id, { grades: updatedGrades });
                  }

                  if (physicsRecord && physicsRecord.score > 0) {
                    const existing = existingGrades.find(g => g.subject === "Physics");
                    const updatedGrades = existing
                      ? existingGrades.map(g => g.subject === "Physics" ? { subject: "Physics", teacher: currentTeacher?.name || "Teacher", grade: physicsRecord.grade || calculateGrade(physicsRecord.score), score: physicsRecord.score } : g)
                      : [...existingGrades, { subject: "Physics", teacher: currentTeacher?.name || "Teacher", grade: physicsRecord.grade || calculateGrade(physicsRecord.score), score: physicsRecord.score }];
                    updateStudent(student.id, { grades: updatedGrades });
                  }
                });
                alert("Grades saved successfully!");
              }}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >Save Grades</button>
          </div>
        )}

        {activeTab === 'homework' && (
          <div>
            <h3 className="font-medium mb-4">Assign Homework / Announcement</h3>
            {showHomeworkForm ? (
              <form onSubmit={handleHomeworkSubmit} className="space-y-4 max-w-2xl">
                <input type="text" placeholder="Title" value={homeworkData.title} onChange={(e) => setHomeworkData({...homeworkData, title: e.target.value})} className="w-full p-2 border border-slate-300 rounded" required />
                <input type="text" placeholder="Subject" value={homeworkData.subject} onChange={(e) => setHomeworkData({...homeworkData, subject: e.target.value})} className="w-full p-2 border border-slate-300 rounded" />
                <input type="date" value={homeworkData.dueDate} onChange={(e) => setHomeworkData({...homeworkData, dueDate: e.target.value})} className="w-full p-2 border border-slate-300 rounded" />
                <textarea placeholder="Description" value={homeworkData.description} onChange={(e) => setHomeworkData({...homeworkData, description: e.target.value})} className="w-full p-2 border border-slate-300 rounded h-32" />
                <div className="flex gap-2 justify-end">
                  <button type="button" onClick={() => setShowHomeworkForm(false)} className="px-4 py-2 border border-slate-300 rounded-lg">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Post Homework</button>
                </div>
              </form>
            ) : (
              <button onClick={() => setShowHomeworkForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">+ Create New Assignment</button>
            )}
          </div>
        )}

        {activeTab === 'classlist' && (
          <div>
            <h3 className="font-medium mb-4">Class Roster & Export</h3>
            <ExportTools students={myStudents} />
            <DataTable
              data={myStudents}
              columns={[
                { key: "name", header: "Name" },
                { key: "rollNo", header: "Roll No" },
                { key: "grade", header: "Grade" },
                { key: "attendanceRate", header: "Attendance", render: (r: any) => `${r.attendanceRate}%` },
              ]}
              pageSize={50}
            />
          </div>
        )}

        {activeTab === 'calendar' && (
          <div>
            <h3 className="font-medium mb-4">Academic Calendar</h3>
            <p className="text-slate-500">View school events and holidays. Detailed calendar management available in Admin portal.</p>
          </div>
        )}
      </div>
    </div>
  );
}

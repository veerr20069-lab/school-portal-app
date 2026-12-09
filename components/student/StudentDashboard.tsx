// components/student/StudentDashboard.tsx - Professional Student Portal
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { DataTable } from "../shared/DataTable";
import { FeePortal } from "./FeePortal";
import { ExportTools } from "../shared/ExportTools";
import { StudentProfile } from "../../types/portal";

interface StudentDashboardProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function StudentDashboard({ activeTab: externalActiveTab, onTabChange: externalOnTabChange }: StudentDashboardProps) {
  const { currentStudent, fees, currentUserId, calendar, students } = usePortal();
  const [internalActiveTab, setInternalActiveTab] = useState<'dashboard' | 'fees' | 'attendance' | 'grades' | 'achievements' | 'homework' | 'resources'>('dashboard');

  // Sync with external tab state
  const activeTab = externalActiveTab || internalActiveTab;
  const onTabChange = externalOnTabChange || setInternalActiveTab;

  // Keep internal state in sync
  if (externalActiveTab && externalActiveTab !== internalActiveTab) {
    setInternalActiveTab(externalActiveTab as any);
  }

  const student = currentStudent || {
    name: "Student",
    grade: "N/A",
    rollNo: currentUserId || "N/A",
    attendanceRate: 0
  };
  const rollNo = currentUserId || student.rollNo;

  const attendanceColumns = [
    { key: "month", header: "Month" },
    { key: "present", header: "Present" },
    { key: "absent", header: "Absent" },
    { key: "percentage", header: "Percentage", render: (r: any) => `${r.percentage}%` },
  ];

  const attendanceData = [
    { id: "1", month: "January", present: 20, absent: 2, percentage: 91 },
    { id: "2", month: "February", present: 18, absent: 2, percentage: 90 },
    { id: "3", month: "March", present: 22, absent: 1, percentage: 96 },
  ];

  const gradeColumns = [
    { key: "subject", header: "Subject" },
    { key: "teacher", header: "Teacher" },
    { key: "grade", header: "Grade" },
    { key: "score", header: "Score", render: (r: any) => `${r.score}%` },
  ];

  const gradeData = [
    { id: "1", subject: "Mathematics", teacher: "Dr. Sharma", grade: "A", score: 94 },
    { id: "2", subject: "Physics", teacher: "Mr. Patel", grade: "A-", score: 89 },
    { id: "3", subject: "Chemistry", teacher: "Ms. Gupta", grade: "B+", score: 85 },
    { id: "4", subject: "English", teacher: "Mrs. Khan", grade: "A", score: 92 },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
            {student.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{student.name}</h2>
            <p className="text-slate-500">Roll No: {rollNo} | Grade: {student.grade}</p>
            <p className="text-sm text-slate-400">Academic Year: 2026-2027</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-3xl font-bold text-green-600">{student.attendanceRate}%</p>
            <p className="text-sm text-slate-500">Overall Attendance</p>
          </div>
        </div>
      </div>

      {/* Export Tools */}
      <ExportTools
        students={currentStudent ? [currentStudent] : []}
        grades={currentStudent?.grades?.map(g => ({
          studentId: currentStudent.id,
          studentName: currentStudent.name,
          ...g
        })) || []}
        attendance={currentStudent?.attendance?.map(a => ({
          studentId: currentStudent.id,
          studentName: currentStudent.name,
          ...a
        })) || []}
        title="My Academic Records Export"
        filename="my_records"
      />

      {activeTab === 'dashboard' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fee Summary */}
            <FeePortal />

            {/* Attendance */}
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Attendance Overview</h3>
              <DataTable
                data={attendanceData}
                columns={attendanceColumns}
                pageSize={10}
                emptyMessage="No attendance records available."
              />
            </div>

            {/* Grades */}
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm lg:col-span-2">
              <h3 className="text-lg font-semibold mb-4">Academic Performance</h3>
              <DataTable
                data={gradeData}
                columns={gradeColumns}
                pageSize={10}
                emptyMessage="No grade records available."
              />
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Achievements & Certificates</h3>
            <p className="text-slate-500">No achievements recorded yet. Teachers can upload certificates from their portal.</p>
          </div>
        </>
      )}

      {activeTab === 'fees' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">My Fee Details</h3>
          <FeePortal />
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Attendance Details</h3>
          <DataTable
            data={attendanceData}
            columns={attendanceColumns}
            pageSize={10}
            emptyMessage="No attendance records available."
          />
        </div>
      )}

      {activeTab === 'grades' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Grade Report</h3>
          <DataTable
            data={gradeData}
            columns={gradeColumns}
            pageSize={10}
            emptyMessage="No grade records available."
          />
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Achievements & Certificates</h3>
          <p className="text-slate-500">No achievements recorded yet. Teachers can upload certificates from their portal.</p>
        </div>
      )}

      {activeTab === 'homework' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Assignments & Homework</h3>
          <p className="text-slate-500">No pending assignments. Check announcements for new homework.</p>
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Learning Resources</h3>
          <p className="text-slate-500">Resources will be available here.</p>
        </div>
      )}
    </div>
  );
}

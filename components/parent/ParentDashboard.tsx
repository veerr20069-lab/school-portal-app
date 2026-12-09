// components/parent/ParentDashboard.tsx - Professional Parent Portal
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { DataTable } from "../shared/DataTable";
import { ComplaintForm } from "./ComplaintForm";
import { ExportTools } from "../shared/ExportTools";

interface ParentDashboardProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function ParentDashboard({ activeTab: externalActiveTab, onTabChange: externalOnTabChange }: ParentDashboardProps) {
  const { currentStudent, fees, complaints, students, addComplaint, updateComplaint, calendar, announcements } = usePortal();
  const [internalActiveTab, setInternalActiveTab] = useState<'dashboard' | 'fees' | 'attendance' | 'grades' | 'communication' | 'complaints' | 'resources'>('dashboard');
  const [selectedChild, setSelectedChild] = useState<string | null>(null);
  const [showComplaintForm, setShowComplaintForm] = useState(false);

  // Sync with external tab state
  const activeTab = externalActiveTab || internalActiveTab;
  const onTabChange = externalOnTabChange || setInternalActiveTab;

  // Keep internal state in sync
  if (externalActiveTab && externalActiveTab !== internalActiveTab) {
    setInternalActiveTab(externalActiveTab as any);
  }

  // For parent, show all their children (students linked to this parent)
  // In demo, we'll use the first student as the "child"
  const children = students.length > 0 ? students : [
    { id: "1", name: "Alex Morgan", grade: "12-A", rollNo: "SA12001", avatar: "", attendanceRate: 95 },
  ];

  const child = selectedChild ? children.find(c => c.id === selectedChild) : (children[0] || null);

  if (!child) {
    return (
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <p className="text-slate-500">No children linked to this account. Please contact administration.</p>
      </div>
    );
  }

  const rollNo = child.rollNo;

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

  // Filter complaints for this child
  const childComplaints = complaints.filter(c => c.userId === rollNo);

  return (
    <div className="space-y-6">
      {/* Child Selector & Profile Header */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-2xl font-bold text-green-700">
            {child.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{child.name}</h2>
            <p className="text-slate-500">Roll No: {rollNo} | Grade: {child.grade}</p>
            <p className="text-sm text-slate-400">Academic Year: 2026-2027</p>
          </div>
          <div className="ml-auto flex items-center gap-4">
            {children.length > 1 && (
              <select
                value={selectedChild || children[0].id}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              >
                {children.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.grade})</option>
                ))}
              </select>
            )}
            <div className="text-right">
              <p className="text-3xl font-bold text-green-600">{child.attendanceRate}%</p>
              <p className="text-sm text-slate-500">Overall Attendance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Export Tools */}
      <ExportTools
        students={children}
        title="My Children's Academic Records Export"
        filename="children_records"
      />

      {activeTab === 'dashboard' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fee Summary */}
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Fee Summary</h3>
              <div className="space-y-3">
                {fees.map(fee => (
                  <div key={fee.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium">{fee.category}</p>
                      <p className="text-sm text-slate-500">Due: {fee.dueDate} | {fee.frequency}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-800">${fee.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded ${
                        fee.status === 'Paid' ? 'bg-green-100 text-green-700' :
                        fee.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {fee.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Quick Overview</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{child.attendanceRate}%</p>
                  <p className="text-sm text-slate-500">Attendance</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">A</p>
                  <p className="text-sm text-slate-500">Avg Grade</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg">
                  <p className="text-2xl font-bold text-amber-600">{childComplaints.length}</p>
                  <p className="text-sm text-slate-500">Open Complaints</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">{announcements.length}</p>
                  <p className="text-sm text-slate-500">Announcements</p>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Upcoming School Events</h3>
            <DataTable
              data={calendar.slice(0, 5)}
              columns={[
                { key: "date", header: "Date" },
                { key: "title", header: "Event" },
                { key: "type", header: "Type", render: (r: any) => (
                  <span className={`px-2 py-1 text-xs rounded font-medium ${
                    r.type === 'Holiday' ? 'bg-red-100 text-red-700' :
                    r.type === 'Exam' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {r.type}
                  </span>
                )},
                { key: "description", header: "Details" },
              ]}
              pageSize={5}
              emptyMessage="No upcoming events."
            />
          </div>
        </>
      )}

      {activeTab === 'fees' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Fee Payment Details</h3>
          <div className="space-y-3">
            {fees.map(fee => (
              <div key={fee.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">{fee.category}</p>
                  <p className="text-sm text-slate-500">Due: {fee.dueDate} | {fee.frequency}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold text-slate-800">${fee.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded ${
                    fee.status === 'Paid' ? 'bg-green-100 text-green-700' :
                    fee.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {fee.status}
                  </span>
                  {fee.status !== 'Paid' && (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Attendance Details for {child.name}</h3>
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
          <h3 className="text-lg font-semibold mb-4">Grade Report for {child.name}</h3>
          <DataTable
            data={gradeData}
            columns={gradeColumns}
            pageSize={10}
            emptyMessage="No grade records available."
          />
        </div>
      )}

      {activeTab === 'communication' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Contact Teachers</h3>
          <p className="text-slate-500 mb-4">Select a teacher to send a message:</p>
          <div className="space-y-3">
            <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition flex justify-between items-center">
              <div>
                <p className="font-medium">Dr. Sharma</p>
                <p className="text-sm text-slate-500">Mathematics Teacher</p>
              </div>
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">Message</button>
            </button>
            <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition flex justify-between items-center">
              <div>
                <p className="font-medium">Mr. Patel</p>
                <p className="text-sm text-slate-500">Physics Teacher</p>
              </div>
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">Message</button>
            </button>
            <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition flex justify-between items-center">
              <div>
                <p className="font-medium">Mrs. Khan</p>
                <p className="text-sm text-slate-500">English Teacher</p>
              </div>
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">Message</button>
            </button>
          </div>
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Complaint History</h3>
            <button
              onClick={() => setShowComplaintForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + File New Complaint
            </button>
          </div>

          {showComplaintForm && (
            <ComplaintForm
              onClose={() => setShowComplaintForm(false)}
              studentId={rollNo}
              studentName={child.name}
            />
          )}

          <DataTable
            data={childComplaints}
            columns={[
              { key: "date", header: "Date" },
              { key: "subject", header: "Subject" },
              { key: "status", header: "Status", render: (r: any) => (
                <span className={`px-2 py-1 text-xs rounded font-medium ${
                  r.status === 'Open' ? 'bg-red-100 text-red-700' :
                  r.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                }`}>
                  {r.status}
                </span>
              )},
              { key: "message", header: "Details" },
            ]}
            pageSize={10}
            emptyMessage="No complaints filed yet."
          />
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Learning Resources for {child.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              <h4 className="font-medium">Syllabus - {child.grade}</h4>
              <p className="text-sm text-slate-500 mt-1">Download the complete syllabus for the academic year.</p>
              <button className="mt-2 text-blue-600 hover:underline text-sm">Download</button>
            </div>
            <div className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              <h4 className="font-medium">School Calendar 2026-2027</h4>
              <p className="text-sm text-slate-500 mt=1">Important dates, holidays, and examination schedule.</p>
              <button className="mt-2 text-blue-600 hover:underline text-sm">View</button>
            </div>
            <div className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              <h4 className="font-medium">Parent Handbook</h4>
              <p className="text-sm text-slate-500 mt=1">School policies, procedures, and guidelines for parents.</p>
              <button className="mt-2 text-blue-600 hover:underline text-sm">Read</button>
            </div>
            <div className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              <h4 className="font-medium">Emergency Contacts</h4>
              <p className="text-sm text-slate-500 mt=1">Important phone numbers and emergency procedures.</p>
              <button className="mt-2 text-blue-600 hover:underline text-sm">View</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
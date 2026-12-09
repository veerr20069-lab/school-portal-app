// components/admin/StudentManager.tsx - Professional Student Management
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { StudentProfile } from "../../types/portal";
import { DataTable } from "../shared/DataTable";

export function StudentManager() {
  const { students, addStudent, updateStudent } = usePortal();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<StudentProfile | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    grade: "",
    rollNo: "",
    avatar: "",
    attendanceRate: 0,
  });

  const resetForm = () => {
    setFormData({ name: "", grade: "", rollNo: "", avatar: "", attendanceRate: 0 });
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNo || !formData.grade) return;

    const student: StudentProfile = {
      id: editing?.id || Date.now().toString(),
      ...formData,
    };

    if (editing) {
      updateStudent(editing.id, student);
    } else {
      addStudent(student);
    }
    resetForm();
  };

  const handleEdit = (student: StudentProfile) => {
    setEditing(student);
    setFormData(student);
    setShowForm(true);
  };

  const columns = [
    { key: "name", header: "Student Name" },
    { key: "rollNo", header: "Roll No" },
    { key: "grade", header: "Grade" },
    { key: "attendanceRate", header: "Attendance", render: (r: StudentProfile) => (
      <div className="flex items-center gap-2">
        <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${r.attendanceRate}%` }}></div>
        </div>
        <span className="text-sm font-medium">{r.attendanceRate}%</span>
      </div>
    )},
    {
      key: "actions",
      header: "Actions",
      render: (row: StudentProfile) => (
        <button onClick={(e) => { e.stopPropagation(); handleEdit(row); }} className="text-blue-600 hover:underline text-sm">Edit</button>
      )
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Student Directory</h2>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Student
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <h3 className="font-medium">{editing ? "Edit Student" : "Add New Student"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="text" placeholder="Roll Number" value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="text" placeholder="Grade/Class (e.g., 12-A)" value={formData.grade} onChange={(e) => setFormData({...formData, grade: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="number" placeholder="Attendance %" value={formData.attendanceRate} onChange={(e) => setFormData({...formData, attendanceRate: Number(e.target.value)})} className="p-2 border border-slate-300 rounded-lg" min="0" max="100" />
          </div>
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">{editing ? "Update" : "Add"}</button>
          </div>
        </form>
      )}

      <DataTable
        data={students}
        columns={columns}
        searchKey="name"
        pageSize={25}
        emptyMessage="No students registered yet. Click 'Add Student' to register the first student."
      />
    </div>
  );
}

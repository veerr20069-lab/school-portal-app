// components/admin/TeacherManager.tsx - Professional Teacher Management & Duty Assignment
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { TeacherProfile } from "../../types/portal";
import { DataTable } from "../shared/DataTable";

export function TeacherManager() {
  const { teachers, addTeacher, updateTeacher } = usePortal();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<TeacherProfile | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    subject: "",
    classes: "",
    dutyAssignment: "",
  });

  const resetForm = () => {
    setFormData({ name: "", employeeId: "", subject: "", classes: "", dutyAssignment: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.employeeId) return;

    const teacher: TeacherProfile = {
      id: editing?.id || Date.now().toString(),
      ...formData,
    };

    if (editing) {
      updateTeacher(editing.id, teacher);
    } else {
      addTeacher(teacher);
    }
    resetForm();
  };

  const handleEdit = (teacher: TeacherProfile) => {
    setEditing(teacher);
    setFormData(teacher);
    setShowForm(true);
  };

  const columns = [
    { key: "name", header: "Teacher Name" },
    { key: "employeeId", header: "Employee ID" },
    { key: "subject", header: "Subject" },
    { key: "classes", header: "Assigned Classes" },
    { key: "dutyAssignment", header: "Incharge / Duty" },
    {
      key: "actions",
      header: "Actions",
      render: (row: TeacherProfile) => (
        <button onClick={(e) => { e.stopPropagation(); handleEdit(row); }} className="text-blue-600 hover:underline text-sm">Edit</button>
      )
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Teacher Directory & Duty Assignment</h2>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Teacher
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <h3 className="font-medium">{editing ? "Edit Teacher" : "Add New Teacher"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="text" placeholder="Employee ID (e.g., EMP001)" value={formData.employeeId} onChange={(e) => setFormData({...formData, employeeId: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="text" placeholder="Subject Specialization" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="p-2 border border-slate-300 rounded-lg" />
            <input type="text" placeholder="Assigned Classes (e.g., 12-A, 11-B)" value={formData.classes} onChange={(e) => setFormData({...formData, classes: e.target.value})} className="p-2 border border-slate-300 rounded-lg" />
            <input type="text" placeholder="Incharge / Duty Assignment" value={formData.dutyAssignment} onChange={(e) => setFormData({...formData, dutyAssignment: e.target.value})} className="p-2 border border-slate-300 rounded-lg md:col-span-2" />
          </div>
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">{editing ? "Update" : "Add"}</button>
          </div>
        </form>
      )}

      <DataTable
        data={teachers}
        columns={columns}
        searchKey="name"
        pageSize={25}
        emptyMessage="No teachers registered yet. Click 'Add Teacher' to register."
      />
    </div>
  );
}

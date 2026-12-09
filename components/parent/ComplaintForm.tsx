// components/parent/ComplaintForm.tsx - Complaint Filing Form
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { Complaint } from "../../types/portal";

interface ComplaintFormProps {
  onClose: () => void;
  studentId: string;
  studentName: string;
}

export function ComplaintForm({ onClose, studentId, studentName }: ComplaintFormProps) {
  const { addComplaint } = usePortal();
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    category: "General",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject || !formData.message) return;

    const complaint: Complaint = {
      id: Date.now().toString(),
      userId: studentId,
      userName: studentName,
      role: "parent",
      subject: formData.subject,
      message: formData.message,
      date: new Date().toISOString().split('T')[0],
      status: "Open",
    };

    addComplaint(complaint);
    alert("Complaint submitted successfully!");
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4 mb-6">
      <div className="flex justify-between items-center">
        <h3 className="font-medium">File New Complaint</h3>
        <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-700">✕</button>
      </div>
      <p className="text-sm text-slate-500">Filing on behalf of: <strong>{studentName}</strong> (Roll No: {studentId})</p>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Subject (e.g., Library AC not working, Transport delay, etc.)"
          value={formData.subject}
          onChange={(e) => setFormData({...formData, subject: e.target.value})}
          className="w-full p-2 border border-slate-300 rounded-lg"
          required
        />
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          className="w-full p-2 border border-slate-300 rounded-lg"
        >
          <option value="General">General</option>
          <option value="Academic">Academic</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Transport">Transport</option>
          <option value="Staff">Staff Conduct</option>
          <option value="Fee">Fee Related</option>
          <option value="Other">Other</option>
        </select>
        <textarea
          placeholder="Describe your concern in detail..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full p-2 border border-slate-300 rounded-lg h-32"
          required
        />
      </div>
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Submit Complaint</button>
      </div>
    </form>
  );
}
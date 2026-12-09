// components/admin/CalendarManager.tsx - Academic Calendar & Holiday Management
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { CalendarEvent } from "../../types/portal";
import { DataTable } from "../shared/DataTable";

export function CalendarManager() {
  const { calendar, addCalendarEvent, deleteCalendarEvent } = usePortal();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    type: "Holiday" as CalendarEvent['type'],
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.date) return;

    const event: CalendarEvent = {
      id: Date.now().toString(),
      ...formData,
    };

    addCalendarEvent(event);
    setFormData({ title: "", date: "", type: "Holiday", description: "" });
    setShowForm(false);
  };

  const columns = [
    { key: "date", header: "Date" },
    { key: "title", header: "Event Title" },
    { key: "type", header: "Type", render: (r: CalendarEvent) => (
      <span className={`px-2 py-1 text-xs rounded font-medium ${
        r.type === 'Holiday' ? 'bg-red-100 text-red-700' :
        r.type === 'Exam' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
      }`}>
        {r.type}
      </span>
    )},
    { key: "description", header: "Description" },
    {
      key: "actions",
      header: "Actions",
      render: (r: CalendarEvent) => (
        <button onClick={() => deleteCalendarEvent(r.id)} className="text-red-600 hover:underline text-sm">Delete</button>
      )
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Academic Calendar & Holidays</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {showForm ? "Cancel" : "+ Add Event"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <h3 className="font-medium">Add Calendar Event / Holiday</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" placeholder="Event Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="p-2 border border-slate-300 rounded-lg" required />
            <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value as any})} className="p-2 border border-slate-300 rounded-lg">
              <option value="Holiday">Holiday</option>
              <option value="Exam">Exam</option>
              <option value="Event">Event</option>
              <option value="Duty">Duty</option>
            </select>
            <input type="text" placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="p-2 border border-slate-300 rounded-lg md:col-span-3" />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Event</button>
          </div>
        </form>
      )}

      <DataTable
        data={calendar}
        columns={columns}
        searchKey="title"
        pageSize={20}
        emptyMessage="No academic calendar events scheduled."
      />
    </div>
  );
}

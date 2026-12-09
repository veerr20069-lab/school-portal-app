// components/admin/AnnouncementManager.tsx - Professional Announcement Management
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { Announcement } from "../../types/portal";
import { DataTable } from "../shared/DataTable";

export function AnnouncementManager() {
  const { announcements, addAnnouncement } = usePortal();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "General",
    content: "",
    author: "Administration",
  });

  const categories = ["Urgent", "Academic", "Event", "Holiday", "General", "Fee Reminder", "Exam Schedule"];

  const resetForm = () => {
    setFormData({ title: "", category: "General", content: "", author: "Administration" });
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    const announcement: Announcement = {
      id: editing?.id || Date.now().toString(),
      ...formData,
      date: new Date().toISOString().split('T')[0],
    };

    addAnnouncement(announcement);
    resetForm();
  };

  const columns = [
    { key: "title", header: "Title" },
    { key: "category", header: "Category", render: (r: Announcement) => (
      <span className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-700">{r.category}</span>
    )},
    { key: "date", header: "Date" },
    { key: "author", header: "Author" },
    {
      key: "actions",
      header: "Actions",
      render: (row: Announcement) => (
        <button className="text-red-600 hover:underline text-sm"
          onClick={(e) => { e.stopPropagation(); if (confirm("Delete this announcement?")) { /* delete logic */ } }}>
          Delete
        </button>
      )
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Announcements & Circulars</h2>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + New Announcement
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <h3 className="font-medium">{editing ? "Edit Announcement" : "Create New Announcement"}</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Title"
              className="w-full p-2 border border-slate-300 rounded-lg"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <select
              className="w-full p-2 border border-slate-300 rounded-lg"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea
              placeholder="Content / Description"
              rows={4}
              className="w-full p-2 border border-slate-300 rounded-lg"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
            />
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={resetForm} className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-100">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                {editing ? "Update" : "Publish"}
              </button>
            </div>
          </div>
        </form>
      )}

      <DataTable
        data={announcements}
        columns={columns}
        searchKey="title"
        pageSize={20}
        emptyMessage="No announcements published yet."
      />
    </div>
  );
}

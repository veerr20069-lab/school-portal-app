// components/shared/ResourceCenter.tsx - Dynamic Resource Center
"use client";

import { usePortal } from "../../context/PortalContext";
import { CalendarEvent, Announcement } from "../../types/portal";

export function ResourceCenter() {
  const { calendar, announcements, settings } = usePortal();

  // Generate dynamic resources from calendar and announcements
  const resources = [
    {
      name: `Academic Calendar ${settings.academicYear}`,
      type: "PDF",
      description: "Complete school calendar with all holidays, exams, and events",
      data: calendar,
    },
    {
      name: `Holiday List ${settings.academicYear}`,
      type: "PDF",
      description: "All scheduled holidays for the academic year",
      data: calendar.filter(e => e.type === 'Holiday'),
    },
    {
      name: "Examination Schedule",
      type: "PDF",
      description: "Upcoming exam dates and timetable",
      data: calendar.filter(e => e.type === 'Exam'),
    },
    {
      name: "School Announcements",
      type: "PDF",
      description: "All recent school announcements and notifications",
      data: announcements,
    },
    {
      name: "Assignment Template",
      type: "DOCX",
      description: "Standard template for homework assignments",
      data: null,
    },
    {
      name: "Parent Handbook",
      type: "PDF",
      description: "School policies, procedures, and guidelines",
      data: null,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm mt-6">
      <h3 className="font-semibold mb-4">Downloadable Resources</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((res, i) => (
          <div key={i} className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                res.type === 'PDF' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {res.type === 'PDF' ? '📄' : '📝'}
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{res.name}</h4>
                <p className="text-sm text-slate-500 mt-1">{res.description}</p>
                {res.data && (
                  <p className="text-xs text-slate-400 mt-1">
                    {Array.isArray(res.data) ? res.data.length : 0} items available
                  </p>
                )}
              </div>
              <button className="text-blue-600 hover:underline text-sm whitespace-nowrap">
                {res.type === 'PDF' ? 'Download PDF' : 'Download DOCX'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// components/admin/AdminDashboard.tsx - Main Admin Portal
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { BrandingEditor } from "./BrandingEditor";
import { FeeManager } from "./FeeManager";
import { AnnouncementManager } from "./AnnouncementManager";
import { StudentManager } from "./StudentManager";
import { TeacherManager } from "./TeacherManager";
import { CalendarManager } from "./CalendarManager";
import { ExportTools } from "../shared/ExportTools";

interface AdminDashboardProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AdminDashboard({ activeTab: externalActiveTab, onTabChange: externalOnTabChange }: AdminDashboardProps) {
  const { students, fees, teachers, calendar, complaints } = usePortal();
  const [internalActiveTab, setInternalActiveTab] = useState<'branding' | 'fees' | 'announcements' | 'students' | 'teachers' | 'calendar'>('branding');

  // Sync with external tab state
  const activeTab = externalActiveTab || internalActiveTab;
  const onTabChange = externalOnTabChange || setInternalActiveTab;

  // Keep internal state in sync
  if (externalActiveTab && externalActiveTab !== internalActiveTab) {
    setInternalActiveTab(externalActiveTab as any);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex gap-2 border-b border-slate-200 mb-4 flex-wrap">
          {(['branding', 'fees', 'announcements', 'students', 'teachers', 'calendar'] as const).map(tab => (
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
          students={students}
          fees={fees}
          teachers={teachers}
          events={calendar}
          complaints={complaints}
          title="Admin Export Center"
        />

        {activeTab === 'branding' && <BrandingEditor />}
        {activeTab === 'fees' && <FeeManager />}
        {activeTab === 'announcements' && <AnnouncementManager />}
        {activeTab === 'students' && <StudentManager />}
        {activeTab === 'teachers' && <TeacherManager />}
        {activeTab === 'calendar' && <CalendarManager />}
      </div>
    </div>
  );
}

// components/Sidebar.tsx - Professional Navigation Sidebar (Tab-based, Mobile Drawer)
"use client";

import { useState, useEffect } from "react";
import { usePortal } from "../context/PortalContext";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeTab, onTabChange, isOpen, onClose }: SidebarProps) {
  const { currentRole } = usePortal();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const navItems = {
    admin: [
      { tab: "branding", label: "Branding", icon: "🎨" },
      { tab: "fees", label: "Fee Structure", icon: "💰" },
      { tab: "announcements", label: "Announcements", icon: "📢" },
      { tab: "students", label: "Students", icon: "👥" },
      { tab: "teachers", label: "Teachers", icon: "👨‍🏫" },
      { tab: "calendar", label: "Academic Calendar", icon: "📅" },
      { tab: "reports", label: "Reports", icon: "📊" },
    ],
    teacher: [
      { tab: "attendance", label: "Attendance", icon: "✅" },
      { tab: "grades", label: "Gradebook", icon: "📝" },
      { tab: "homework", label: "Assignments", icon: "📚" },
      { tab: "classlist", label: "Class Roster", icon: "👥" },
      { tab: "calendar", label: "Calendar", icon: "📅" },
    ],
    student: [
      { tab: "dashboard", label: "My Dashboard", icon: "🏠" },
      { tab: "fees", label: "My Fees", icon: "💰" },
      { tab: "attendance", label: "Attendance", icon: "📅" },
      { tab: "grades", label: "Grades", icon: "📊" },
      { tab: "achievements", label: "Achievements", icon: "🏆" },
      { tab: "homework", label: "Assignments", icon: "📚" },
      { tab: "resources", label: "Resources", icon: "📁" },
    ],
    parent: [
      { tab: "dashboard", label: "Child's Dashboard", icon: "🏠" },
      { tab: "fees", label: "Fee Payment", icon: "💰" },
      { tab: "attendance", label: "Attendance", icon: "📅" },
      { tab: "grades", label: "Grades", icon: "📊" },
      { tab: "communication", label: "Contact Teacher", icon: "💬" },
      { tab: "complaints", label: "Complaints", icon: "📝" },
      { tab: "resources", label: "Resources", icon: "📁" },
    ],
  };

  const items = currentRole ? navItems[currentRole as keyof typeof navItems] : [];

  if (!currentRole) return null;

  // Mobile drawer
  if (isMobile) {
    return (
      <>
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
        )}
        <aside
          className={`fixed top-0 left-0 z-50 w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Navigation menu"
        >
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {currentRole.charAt(0).toUpperCase() + currentRole.slice(1)} Portal
            </h3>
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              aria-label="Close navigation"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 p-3 space-y-1 overflow-y-auto">
            {items.map(item => (
              <button
                key={item.tab}
                onClick={() => {
                  onTabChange(item.tab);
                  onClose();
                }}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition w-full text-left touch-target ${
                  activeTab === item.tab
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-slate-200">
            <p className="text-xs text-slate-400 text-center">
              Academic Year 2026-2027
            </p>
          </div>
        </aside>
      </>
    );
  }

  // Desktop sidebar
  return (
    <nav className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col hidden lg:flex">
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {currentRole.charAt(0).toUpperCase() + currentRole.slice(1)} Portal
        </h3>
      </div>
      <div className="flex-1 p-3 space-y-1 overflow-y-auto">
        {items.map(item => (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition w-full text-left ${
              activeTab === item.tab
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-slate-200">
        <p className="text-xs text-slate-400 text-center">
          Academic Year 2026-2027
        </p>
      </div>
    </nav>
  );
}

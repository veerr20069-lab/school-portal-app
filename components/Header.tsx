// components/Header.tsx - Professional Header with User Menu & Mobile Menu Button
"use client";

import { usePortal } from "../context/PortalContext";
import { Role } from "../types/portal";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { settings, currentRole, currentUserId, logout } = usePortal();

  const roleLabels: Record<Role, string> = {
    admin: "Administrator",
    teacher: "Teacher",
    student: "Student",
    parent: "Parent",
  };

  const getRoleLabel = (role: Role | null): string => {
    return role ? roleLabels[role] : "Guest";
  };

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg touch-target"
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <img src={settings.logoUrl} alt="Logo" className="w-9 h-9 object-contain" />
        <div className="hidden sm:block">
          <h1 className="font-bold text-slate-800">{settings.name}</h1>
          <p className="text-xs text-slate-500">{settings.tagline}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 text-sm">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {getRoleLabel(currentRole)}
          </span>
          <span className="text-slate-500">|</span>
          <span className="font-medium text-slate-700">{currentUserId}</span>
        </div>
        <button
          onClick={logout}
          className="px-3 py-2 text-sm bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition touch-target"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

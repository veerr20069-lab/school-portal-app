// app/page.tsx - Main Entry Point with Error Boundary
"use client";

import { useState } from "react";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { LoginView } from "@/components/auth/LoginView";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { StudentDashboard } from "@/components/student/StudentDashboard";
import { TeacherDashboard } from "@/components/teacher/TeacherDashboard";
import { ParentDashboard } from "@/components/parent/ParentDashboard";
import { usePortal } from "@/context/PortalContext";

function AppContent() {
  const { currentRole, isLoading } = usePortal();
  const [activeTab, setActiveTab] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!currentRole) {
    return <LoginView />;
  }

  // Set default tab based on role
  const defaultTabs: Record<string, string> = {
    admin: 'branding',
    teacher: 'attendance',
    student: 'dashboard',
    parent: 'dashboard',
  };

  // Initialize activeTab on role change
  if (!activeTab && currentRole) {
    setActiveTab(defaultTabs[currentRole] || 'dashboard');
  }

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOpen={sidebarOpen}
        onClose={handleSidebarClose}
      />
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={handleMenuClick} />
        <main className="flex-1 p-4 lg:p-6">
          {currentRole === 'admin' && <AdminDashboard activeTab={activeTab} onTabChange={setActiveTab} />}
          {currentRole === 'student' && <StudentDashboard activeTab={activeTab} onTabChange={setActiveTab} />}
          {currentRole === 'teacher' && <TeacherDashboard activeTab={activeTab} onTabChange={setActiveTab} />}
          {currentRole === 'parent' && <ParentDashboard activeTab={activeTab} onTabChange={setActiveTab} />}
        </main>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

# International Advanced School Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, production-ready International School Management & Student Portal web app with live admin branding customization, an itemized fee management system with printable receipts, and role-based views for Admin, Student, and Teacher.

**Architecture:** Next.js (App Router) app using React Context for global state and `localStorage` persistence. The UI is built using Tailwind CSS and `lucide-react` icons, featuring a sleek glassmorphism dashboard layout with dynamic branding (school name, tagline, logo, colors).

**Tech Stack:** Next.js 14/15, React 18/19, Tailwind CSS, Lucide React Icons.

**Spec:** `school-portal-app/docs/superpowers/specs/2026-12-09-school-portal-design.md`

## Global Constraints
- Target directory: `school-portal-app`
- Must build cleanly without errors (`npm run build`)
- Must persist edits to school branding, fees, and announcements across page reloads via `localStorage`
- All fee structures must be editable by the Admin role
- School branding (name, logo, accent color) must immediately update across the header, student portal, and teacher views

## Review Focus
- **State initialization:** App must load default seed data if `localStorage` is empty without throwing hydration errors.
- **Role switching:** Switching roles (Admin ↔ Student ↔ Teacher) must immediately re-render appropriate navigation and permission-restricted controls.
- **Fee updates:** Adding or modifying a fee in Admin mode must instantly reflect in the Student Fee Portal calculations.
- **Invoice receipt modal:** Printing/viewing fee receipts must accurately calculate totals, discounts/penalties, and show the active school logo and name.
- **Responsiveness:** Sidebar navigation must collapse gracefully on mobile viewports.

---

### Task 1: Project Scaffolding & Setup

**Files:**
- Create: `school-portal-app/package.json`
- Create: `school-portal-app/tailwind.config.js`
- Create: `school-portal-app/postcss.config.js`
- Create: `school-portal-app/app/globals.css`
- Create: `school-portal-app/app/layout.tsx`
- Create: `school-portal-app/app/page.tsx`

**Interfaces:**
- Produces: Base Next.js project with Tailwind CSS and `lucide-react` installed.

- [ ] **Step 1: Create `school-portal-app` directory and configuration files**
Scaffold `package.json` with Next.js, React, Tailwind CSS, and `lucide-react` dependencies.

- [ ] **Step 2: Configure Tailwind CSS and global styles**
Write `tailwind.config.js`, `postcss.config.js`, and `app/globals.css` with glassmorphism utility classes and CSS variable bindings for dynamic school accent colors.

- [ ] **Step 3: Verify build environment**
Run `npm install` inside `school-portal-app` and verify local dependencies.

- [ ] **Step 4: Commit scaffolding**
Commit initial project structure.

---

### Task 2: Data Models & Global PortalContext with LocalStorage

**Files:**
- Create: `school-portal-app/types/portal.ts`
- Create: `school-portal-app/context/PortalContext.tsx`

**Interfaces:**
- Produces: `usePortal()` hook providing `settings`, `fees`, `student`, `teacher`, `announcements`, `currentRole`, `setRole()`, `updateSettings()`, `addFee()`, `updateFee()`, `deleteFee()`, `addAnnouncement()`, `markFeePaid()`.

- [ ] **Step 1: Write type definitions in `types/portal.ts`**
Define interfaces for `SchoolSettings`, `FeeItem`, `StudentProfile`, `GradeItem`, `Announcement`, `Role` ("admin" | "student" | "teacher").

- [ ] **Step 2: Write default seed data in `context/PortalContext.tsx`**
Create realistic seed data for an IB International Academy ("St. Andrew International Academy", logo URL, fee items for Term 1/2/3, student "Alex Morgan" profile, teacher "Dr. Sarah Jenkins" profile).

- [ ] **Step 3: Implement `PortalContext` provider with `localStorage` sync**
Safely initialize state from `localStorage` on client mount to prevent SSR hydration mismatch.

- [ ] **Step 4: Verify state updates**
Ensure `updateSettings` and `updateFee` update both React state and `localStorage`.

- [ ] **Step 5: Commit context and types**
Commit `types/portal.ts` and `context/PortalContext.tsx`.

---

### Task 3: Header, Navigation & Quick Role Switcher Components

**Files:**
- Create: `school-portal-app/components/Header.tsx`
- Create: `school-portal-app/components/Sidebar.tsx`
- Create: `school-portal-app/components/RoleSwitcher.tsx`

**Interfaces:**
- Consumes: `usePortal()` hook
- Produces: Responsive top header with dynamic school branding and role switcher dropdown; navigation sidebar filtered by active role.

- [ ] **Step 1: Build `Header.tsx` with dynamic branding**
Render school logo image, school name, tagline, current academic year, active user avatar, and quick role toggle button.

- [ ] **Step 2: Build `RoleSwitcher.tsx` modal / selector**
Provide 1-click switcher between **Administrator**, **Student (Alex Morgan)**, and **Teacher (Dr. Jenkins)**.

- [ ] **Step 3: Build `Sidebar.tsx` navigation**
Navigation links based on role:
- **Admin:** Dashboard, Branding Settings, Fee Structure, Announcements, User Roster
- **Student:** Dashboard, My Fees & Payments, Academics & Grades, Notices
- **Teacher:** Dashboard, Class Attendance, Gradebook, Post Homework

- [ ] **Step 4: Commit navigation components**
Commit `Header.tsx`, `Sidebar.tsx`, and `RoleSwitcher.tsx`.

---

### Task 4: Admin Control Module (Branding & Fee Management)

**Files:**
- Create: `school-portal-app/components/admin/AdminDashboard.tsx`
- Create: `school-portal-app/components/admin/BrandingEditor.tsx`
- Create: `school-portal-app/components/admin/FeeManager.tsx`
- Create: `school-portal-app/components/admin/AnnouncementManager.tsx`

**Interfaces:**
- Consumes: `usePortal()` hook
- Produces: Admin panel to change School Name, Logo, Accent Color, Fee items, and publish school notices.

- [ ] **Step 1: Build `BrandingEditor.tsx`**
Form inputs for School Name, Tagline, School Logo URL, Hero Image URL, and Theme Accent Color picker. Live preview card.

- [ ] **Step 2: Build `FeeManager.tsx`**
Table listing all fee categories. Form to add new fee item (Title, Amount, Due Date, Term/Frequency, Mandatory vs Optional). Actions to edit or delete existing fee categories.

- [ ] **Step 3: Build `AnnouncementManager.tsx`**
Form to create new circulars/announcements with category tag (Urgent, Academic, Event, General).

- [ ] **Step 4: Build `AdminDashboard.tsx` layout wrapper**
Tabbed interface organizing Branding, Fees, and Announcements.

- [ ] **Step 5: Commit Admin module**
Commit admin components.

---

### Task 5: Student Portal & Fee Breakdown with Receipt Generator

**Files:**
- Create: `school-portal-app/components/student/StudentDashboard.tsx`
- Create: `school-portal-app/components/student/FeePortal.tsx`
- Create: `school-portal-app/components/student/InvoiceModal.tsx`
- Create: `school-portal-app/components/student/AcademicsView.tsx`

**Interfaces:**
- Consumes: `usePortal()` hook
- Produces: Student dashboard with academic progress, attendance gauge, fee payment table, simulated checkout action, and printable invoice receipt modal.

- [ ] **Step 1: Build `StudentDashboard.tsx`**
Profile header with student roll number, grade, attendance percentage gauge, next upcoming class, and recent announcements.

- [ ] **Step 2: Build `FeePortal.tsx`**
Fee status metrics cards (Total Dues, Total Paid, Balance Pending). Itemized table of fees with status badges ("Paid" green, "Pending" yellow, "Overdue" red). Action button to "Pay Now" (simulated payment) or "View Receipt".

- [ ] **Step 3: Build `InvoiceModal.tsx`**
Printable receipt pop-up displaying school logo, school name, receipt number, student details, line items breakdown, total paid amount, payment date, and official stamp/signature footer. Includes `window.print()` functionality.

- [ ] **Step 4: Build `AcademicsView.tsx`**
Subject list, report card grade summary, and downloaded assignment list.

- [ ] **Step 5: Commit Student portal components**
Commit student module.

---

### Task 6: Teacher Portal Module

**Files:**
- Create: `school-portal-app/components/teacher/TeacherDashboard.tsx`
- Create: `school-portal-app/components/teacher/AttendanceTracker.tsx`
- Create: `school-portal-app/components/teacher/Gradebook.tsx`

**Interfaces:**
- Consumes: `usePortal()` hook
- Produces: Teacher workflow panel for recording student attendance, grading assignments, and updating class notes.

- [ ] **Step 1: Build `AttendanceTracker.tsx`**
Interactive student list with status toggles (Present, Absent, Late). Summary metrics.

- [ ] **Step 2: Build `Gradebook.tsx`**
Grade entry table allowing entry/edit of student assignment scores.

- [ ] **Step 3: Build `TeacherDashboard.tsx` layout**
Teacher welcome panel with today's schedule and quick actions.

- [ ] **Step 4: Commit Teacher module**
Commit teacher components.

---

### Task 7: Main Application Integration & Build Verification

**Files:**
- Modify: `school-portal-app/app/page.tsx`

**Interfaces:**
- Integrates `PortalProvider`, `Header`, `Sidebar`, `AdminDashboard`, `StudentDashboard`, and `TeacherDashboard` into a seamless responsive web app.

- [ ] **Step 1: Wire up `app/page.tsx` with dynamic view rendering**
Render main container based on `currentRole` and selected active navigation tab.

- [ ] **Step 2: Test live admin branding changes**
Change school name and logo in Admin Branding Editor and verify instant propagation to Student Fee Portal and Header.

- [ ] **Step 3: Verify local build**
Run `npm run build` inside `school-portal-app` to ensure zero TypeScript or Next.js build errors.

- [ ] **Step 4: Final commit**
Commit all completed feature code.

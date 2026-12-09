# Design Specification: International Advanced School Portal

**Date:** 2026-12-09  
**Status:** Pending User Approval  
**Project:** `school-portal-app`

---

## 1. Intent & Why
Educational institutions require modern, international-standard web portals (inspired by platforms like Canvas, ManageBac, and PowerSchool) that allow seamless management of student academic information, fee structures, and school communications. Furthermore, administrators need full customization capabilities so that school names, logos, hero imagery, theme colors, and fee structures are fully editable live in the app without requiring source code modifications.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Full Admin Customization:** Live editing of School Name, Sub-header, School Logo, Hero Image, Primary Accent Color, and itemized Fee Structures.
- **Role-Based Views & Quick Switcher:** Dedicated interfaces for **Admin**, **Student**, and **Teacher**, accessible via dynamic role-switching and quick demo logins.
- **Comprehensive Fee Portal:** Itemized fee tables (Tuition, Transport, Lab/Tech, Exam, Sports fees), payment status badges (Paid, Pending, Overdue), summary metric cards, and downloadable/printable invoice receipts.
- **Academic & Student Portal:** Student overview with attendance breakdown, class schedules/timetables, subject list, grade card, and school notices/announcements.
- **Teacher Tools:** Grade management interface, class attendance tracking, and assignment publication.
- **Data Persistence:** All edits to school settings, fees, grades, and notices persist locally via `localStorage` so changes stay active across reloads.
- **Modern International Design:** Sleek glassmorphism UI, high-contrast typography, dark/light toggle readiness, responsive sidebar/header navigation.

### Non-Goals
- Real payment gateway integration (e.g., Stripe/PayPal API keys) — payment actions will simulate real-time processing and receipt generation.
- Production backend database server (PostgreSQL/MongoDB) in Phase 1 — state is managed cleanly with client-side React context & LocalStorage, structured cleanly to connect to Supabase/API routes later.

### Anti-Goals
- Hardcoded school branding or static non-editable fee structures.
- Clunky, outdated 2000s-era table layouts; the portal must look like an elite 2026 international academy system.

---

## 3. Constraints
- Must run cleanly with standard Node.js (`npm run dev` / `npm run build`).
- Modern Next.js App Router architecture using React, Tailwind CSS, and `lucide-react` icons.
- Must work out of the box with zero external backend configuration required.

---

## 4. Approaches Considered

### Approach 1: Next.js (App Router) + React + Tailwind CSS + Context/LocalStorage State (Selected)
- **Trade-offs:** Fast, zero-setup required for local execution, highly componentized, easy to customize and scale to a full backend backend later.
- **Why Selected:** User explicitly selected Option 1 for production-grade modularity and design excellence.

### Approach 2: Single-File HTML + Tailwind CDN + Vanilla JS
- **Trade-offs:** Simple to open, but difficult to maintain, lacks component modularity for complex admin/student/teacher state management.
- **Why Rejected:** Does not meet the international portal quality standards and scalability requirements.

---

## 5. Architecture & Data Model

### Key Data Models
1. **SchoolSettings:**
   - `name`: string
   - `tagline`: string
   - `logoUrl`: string
   - `bannerUrl`: string
   - `accentColor`: string
   - `academicYear`: string

2. **FeeStructure:**
   - `id`: string
   - `category`: string (e.g., "Tuition Fee", "Technology & Lab", "Sports & Activities", "Transportation")
   - `amount`: number
   - `dueDate`: string
   - `frequency`: string ("Annual", "Term 1", "Term 2", "Monthly")
   - `status`: "Paid" | "Pending" | "Overdue"

3. **StudentProfile:**
   - `id`: string
   - `name`: string
   - `grade`: string
   - `rollNo`: string
   - `avatar`: string
   - `attendanceRate`: number
   - `subjects`: Array<{ name: string, code: string, teacher: string, grade: string, score: number }>

4. **Announcements:**
   - `id`: string, `title`: string, `date`: string, `category`: string, `content`: string, `author`: string

---

## 6. What's Left for the Builder
- Scaffold Next.js app inside `school-portal-app` folder using standard configuration.
- Implement React Context (`PortalContext`) for global state, fee management, admin settings, and role switching.
- Build sleek UI components:
  - Header & Sidebar with dynamic branding (School Name + Logo).
  - Admin Branding & Fee Manager tab.
  - Student Dashboard & Fee Breakdown tab with Printable Receipt modal.
  - Teacher Portal tab.
- Add sample seed data for instant preview (St. International IB Academy style).

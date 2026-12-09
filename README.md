# International School Management Portal

A professional, scalable, and white-labeled school management system built with Next.js 14+, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Multi-Role Access**: Dedicated dashboards for Admin, Teacher, Student, and Parent roles.
- **Dynamic Branding**: Admins can change school name, logo, banner, and theme colors directly from the portal.
- **Enterprise Storage**: Custom `StorageService` layer handling up to 1500+ records using a split-key `localStorage` strategy.
- **Academic Management**:
  - Attendance tracking with visual progress.
  - Gradebook and achievement management.
  - Homework/Assignment distribution.
- **Fee Management**: Itemized fee structures, payment tracking, and printable receipts.
- **Communication**: School-wide announcements and category-based circulars.
- **Administrative Tools**: Academic calendar, teacher duty assignments, and Excel-ready class roster exports.
- **Resource Center**: Downloadable documents and study materials.
- **📱 Mobile-First Responsive**: Collapsible sidebar drawer, hamburger menu, touch-friendly targets (44px minimum), safe-area insets for notched devices.
- **📲 PWA Support**: Installable as app, works offline, service worker caching, manifest with shortcuts.
- **🔐 Email OTP Authentication**: Password + OTP login modes, secure 6-digit codes with 5-min expiry.
- **📥 Download/Install Button**: On login page with PWA install prompt detection and iOS manual instructions.
- **📊 CSV Export**: Export data (students, fees, teachers, events, complaints, grades, attendance) from all dashboards.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React + Emoji
- **State Management**: React Context API
- **Persistence**: Enhanced LocalStorage with Atomic Writes
- **PWA**: next-pwa (Workbox)
- **Deployment**: Vercel (vercel.ts config)

## 📋 Role-Based Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| **Admin** | admin@school.edu | admin123 |
| **Teacher** | EMP001 | teacher123 |
| **Student** | SA12001 | student123 |
| **Parent** | SA12001 | parent123 |

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🏗️ Architecture Note

The application uses a service-layer abstraction for storage (`lib/storage.ts`). While currently persisting to `localStorage` for zero-config demoing, it is designed for an easy migration to a backend database (like Supabase, Firebase, or a custom REST API) by swapping the implementation in `StorageService`.

## 📱 PWA Features

- **Offline Support**: Service worker caches static assets and API responses
- **Installable**: Add to home screen on mobile/desktop
- **App Shortcuts**: Quick access to Dashboard and Attendance
- **Auto Updates**: Service worker checks for updates in background

## 🔐 Email OTP Authentication

The portal supports two authentication modes:
1. **Password**: Traditional username/password login
2. **OTP**: 6-digit one-time password sent via email (demo mode shows OTP in console)

To enable real email OTP in production:
1. Copy `.env.example` to `.env.local`
2. Configure your email provider (SendGrid, Resend, Nodemailer, etc.)
3. Update `app/api/auth/send-otp/route.ts` to use your email service

## 📦 Deployment (Vercel)

This project is optimized for deployment on Vercel with `vercel.ts` configuration.

### Quick Deploy

1. Push your code to a GitHub repository.
2. Connect the repository to Vercel.
3. Vercel will automatically detect the Next.js framework and deploy.

### Environment Variables (Production)

Configure these in Vercel dashboard:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Your production URL (e.g., https://school.example.com) |
| `EMAIL_PROVIDER` | Email service: `resend`, `sendgrid`, `nodemailer` |
| `EMAIL_API_KEY` | API key for your email provider |
| `EMAIL_FROM` | Sender email address |
| `NEXTAUTH_SECRET` | Random 32+ character secret |

### vercel.ts Configuration

The `vercel.ts` file configures:
- Build commands and framework detection
- Function timeout (30s for API routes)
- Cache headers for PWA assets (icons, manifest, service worker)
- Regional deployment (iad1 - US East)

## 📱 Mobile Usage

### Installing as App

**Android/Chrome/Edge:**
1. Open the portal in browser
2. Tap menu (⋮) → "Install app" or "Add to Home screen"
3. Confirm installation

**iOS/Safari:**
1. Open the portal in Safari
2. Tap Share (□↑) → "Add to Home Screen"
3. Tap "Add"

### Download Button

The login page includes a "Download/Install" section with:
- **Install as App (PWA)**: One-tap install if supported
- **Download APK (Soon)**: Placeholder for future native build (requires Capacitor/TWA)

## 🧪 Development

```bash
# Run dev server with Turbopack
npm run dev

# Type-check
npx tsc --noEmit

# Lint
npm run lint

# Build production
npm run build

# Preview production build
npm run start
```

## 📁 Project Structure

```
school-portal-app/
├── app/
│   ├── api/auth/           # OTP API routes (send-otp, verify-otp)
│   ├── globals.css         # Global styles + touch targets + safe areas
│   ├── layout.tsx          # Root layout + PWA meta tags
│   ├── page.tsx            # Main app entry
│   └── manifest.json       # PWA manifest
├── components/
│   ├── auth/
│   │   └── LoginView.tsx   # Login with OTP + Download button
│   ├── admin/              # Admin dashboard
│   ├── teacher/            # Teacher dashboard
│   ├── student/            # Student dashboard
│   ├── parent/             # Parent dashboard
│   ├── shared/             # Shared components (DownloadButton, ExportTools, etc.)
│   ├── Header.tsx          # Header with hamburger menu
│   └── Sidebar.tsx         # Collapsible mobile drawer
├── context/
│   └── PortalContext.tsx   # Global state management
├── lib/
│   ├── storage.ts          # StorageService abstraction
│   └── otp-store.ts        # In-memory OTP store (demo)
├── public/
│   ├── icons/              # PWA icons (8 sizes)
│   ├── manifest.json       # PWA manifest
│   └── sw.js               # Service worker (generated)
├── vercel.ts               # Vercel configuration
└── .env.example            # Environment template
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run build` to verify
5. Submit a pull request

---

Built for commercial-grade school administration.
🤖 Generated with [Claude Code](https://claude.com/claude-code)
# Mobile PWA + Email OTP Auth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the school portal mobile-friendly (PWA), add email OTP authentication, add download button on login page, and deploy to Vercel.

**Architecture:** Add PWA support via next-pwa, enhance LoginView with OTP flow and download button, extend PortalContext with OTP state, add API routes for OTP send/verify, configure Vercel deployment.

**Tech Stack:** Next.js 14, next-pwa, Tailwind CSS, Vercel, React Context, localStorage persistence

**Spec:** This plan implements the user's request for mobile PWA, OTP auth, download button, and online deployment.

## Global Constraints

- Next.js 14 App Router with React 18
- TypeScript strict mode
- Tailwind CSS for styling
- localStorage via StorageService abstraction
- Role-based auth: admin, teacher, student, parent
- PWA must work offline-capable
- OTP: 6-digit code, 5-min expiry, email simulation (no real SMTP)
- Build must pass `npm run build` with zero TypeScript errors

## Review Focus

1. **OTP flow on mobile** — SMS keyboard should appear, auto-focus next input
2. **PWA install prompt** — Must show "Add to Home Screen" on mobile Chrome
3. **Download button** — Must trigger APK/web-app download, not confuse users
4. **Session persistence** — OTP login must survive browser close/reopen
5. **Role routing** — After OTP verify, correct dashboard must load

---

### Task 1: Add PWA Configuration (next-pwa)

**Files:**
- Create: `next.config.js` (or modify if exists)
- Create: `public/manifest.json`
- Create: `public/sw.js` (service worker - auto-generated)
- Modify: `package.json` (add next-pwa dependency)

**Interfaces:**
- Consumes: Existing Next.js config
- Produces: PWA-enabled build with manifest, service worker

- [ ] **Step 1: Install next-pwa**
```bash
npm i next-pwa
```

- [ ] **Step 2: Create next.config.js with PWA config**
```js
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'google-fonts',
        expiration: { maxEntries: 4, maxAgeSeconds: 365 * 24 * 60 * 60 }
      }
    },
    {
      urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'images',
        expiration: { maxEntries: 50, maxAgeSeconds: 30 * 24 * 60 * 60 }
      }
    }
  ]
})

module.exports = withPWA({
  reactStrictMode: true,
  images: {
    domains: ['cdn-icons-png.flaticon.com', 'images.unsplash.com']
  }
})
```

- [ ] **Step 3: Create public/manifest.json**
```json
{
  "name": "St. Andrew International Academy",
  "short_name": "School Portal",
  "description": "Advanced International School Management Portal",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f8fafc",
  "theme_color": "#2563eb",
  "orientation": "portrait-primary",
  "icons": [
    { "src": "/icons/icon-72x72.png", "sizes": "72x72", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-96x96.png", "sizes": "96x96", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-128x128.png", "sizes": "128x128", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-144x144.png", "sizes": "144x144", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-152x152.png", "sizes": "152x152", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-192x192.png", "sizes": "192x192", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-384x384.png", "sizes": "384x384", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ],
  "categories": ["education", "productivity"],
  "screenshots": [],
  "shortcuts": [
    { "name": "Dashboard", "url": "/", "description": "View your dashboard" },
    { "name": "Attendance", "url": "/?tab=attendance", "description": "Mark attendance" }
  ]
}
```

- [ ] **Step 4: Add icon placeholders** (create minimal PNG icons or use existing logo)
```bash
# Create simple colored square icons for each size in public/icons/
# Or reference existing logo with multiple sizes
```

- [ ] **Step 5: Add PWA meta tags to layout**
Modify: `app/layout.tsx` - add manifest link, theme-color, apple-mobile-web-app tags

- [ ] **Step 6: Verify build works**
```bash
npm run build
```
Expected: PASS, generates service worker in public/

---

### Task 2: Mobile Responsive Improvements

**Files:**
- Modify: `components/auth/LoginView.tsx` - mobile-first form
- Modify: `components/Sidebar.tsx` - collapsible mobile drawer
- Modify: `components/Header.tsx` - mobile menu button
- Modify: `app/globals.css` - touch-friendly sizes, safe areas

**Interfaces:**
- Consumes: Existing components
- Produces: Mobile-optimized UI

- [ ] **Step 1: Update LoginView for mobile**
- Increase touch targets (min 44px)
- Add `inputmode="numeric"` for OTP fields
- Add `autocomplete="one-time-code"` for OTP
- Stack role selector vertically on mobile

- [ ] **Step 2: Make Sidebar a drawer on mobile**
- Add hamburger menu in Header
- Slide-in overlay on mobile (< 768px)
- Close on link click or backdrop tap

- [ ] **Step 3: Update Header for mobile**
- Add menu button (lg:hidden)
- Condense title on small screens
- Add PWA install prompt button

- [ ] **Step 4: Add touch-friendly CSS**
```css
/* app/globals.css additions */
@media (max-width: 768px) {
  button, input, select { min-height: 44px; }
  .sidebar { position: fixed; z-index: 50; }
}
```

- [ ] **Step 5: Test on mobile viewport** (Chrome DevTools device toolbar)

---

### Task 3: Add Download Button on Login Page

**Files:**
- Modify: `components/auth/LoginView.tsx` - add download section
- Create: `components/shared/DownloadButton.tsx` - reusable component

**Interfaces:**
- Consumes: None (standalone)
- Produces: Download options for users

- [ ] **Step 1: Create DownloadButton component**
```tsx
// components/shared/DownloadButton.tsx
"use client";
export function DownloadButton() {
  const downloadPWA = () => {
    // Trigger PWA install prompt
    if (window.matchMedia('(display-mode: browser)').matches) {
      // Show instructions for manual install
      alert("To install: Chrome menu → Install app / Add to Home screen");
    }
  };

  const downloadAPK = () => {
    // For now, show info - real APK needs Capacitor build
    alert("APK build requires Capacitor setup. Use 'Install App' for PWA version.");
  };

  return (
    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <p className="font-medium text-blue-800 mb-3">Access on Your Phone</p>
      <div className="flex gap-2 flex-wrap">
        <button onClick={downloadPWA} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          📱 Install as App (PWA)
        </button>
        <button onClick={downloadAPK} className="bg-slate-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700">
          📦 Download APK (Coming Soon)
        </button>
      </div>
      <p className="text-xs text-blue-600 mt-2">PWA works offline, installs from browser menu</p>
    </div>
  );
}
```

- [ ] **Step 2: Add to LoginView** (after demo credentials section)

- [ ] **Step 3: Verify render and clicks work**

---

### Task 4: Email OTP Authentication System

**Files:**
- Create: `app/api/auth/send-otp/route.ts` - send OTP email (simulated)
- Create: `app/api/auth/verify-otp/route.ts` - verify OTP
- Modify: `types/portal.ts` - add OTP types
- Modify: `context/PortalContext.tsx` - add OTP state & methods
- Modify: `components/auth/LoginView.tsx` - add OTP flow UI
- Create: `components/auth/OTPView.tsx` - OTP input screen

**Interfaces:**
- Consumes: PortalContext login/logout, StorageService
- Produces: OTP-based login flow replacing password login

- [ ] **Step 1: Add OTP types to portal.ts**
```ts
export interface OTPRecord {
  id: string;
  email: string;
  code: string;
  role: Role;
  userId: string; // rollNo, employeeId, or email
  expiresAt: number;
  attempts: number;
}
```

- [ ] **Step 2: Create send-otp API route**
```ts
// app/api/auth/send-otp/route.ts
import { NextResponse } from 'next/server';

const OTP_STORE = new Map<string, { code: string; expires: number; attempts: number }>();

export async function POST(req: Request) {
  const { email, role, userId } = await req.json();
  if (!email || !role || !userId) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  OTP_STORE.set(email, { code, expires: Date.now() + 5 * 60 * 1000, attempts: 0 });
  
  // Simulate email send - log to console
  console.log(`[OTP EMAIL] To: ${email}, Code: ${code}, Role: ${role}, UserID: ${userId}`);
  
  return NextResponse.json({ success: true, message: 'OTP sent (check console)' });
}
```

- [ ] **Step 3: Create verify-otp API route**
```ts
// app/api/auth/verify-otp/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { email, code, role, userId } = await req.json();
  const record = OTP_STORE.get(email);
  
  if (!record) return NextResponse.json({ error: 'OTP expired or not found' }, { status: 400 });
  if (Date.now() > record.expires) { OTP_STORE.delete(email); return NextResponse.json({ error: 'OTP expired' }, { status: 400 }); }
  if (record.attempts >= 3) { OTP_STORE.delete(email); return NextResponse.json({ error: 'Too many attempts' }, { status: 400 }); }
  if (record.code !== code) { record.attempts++; return NextResponse.json({ error: 'Invalid code' }, { status: 400 }); }
  
  OTP_STORE.delete(email);
  return NextResponse.json({ success: true, role, userId });
}
```

- [ ] **Step 4: Add OTP methods to PortalContext**
```ts
// In PortalContext.tsx
const [otpState, setOtpState] = useState<{ email: string; role: Role; userId: string } | null>(null);

const requestOTP = useCallback(async (email: string, role: Role, userId: string) => {
  const res = await fetch('/api/auth/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, role, userId })
  });
  const data = await res.json();
  if (data.success) setOtpState({ email, role, userId });
  return data;
}, []);

const verifyOTP = useCallback(async (code: string) => {
  if (!otpState) return { success: false, error: 'No OTP requested' };
  const res = await fetch('/api/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...otpState, code })
  });
  const data = await res.json();
  if (data.success) {
    login(data.role, data.userId);
    setOtpState(null);
  }
  return data;
}, [otpState, login]);
```

- [ ] **Step 5: Create OTPView component**
```tsx
// components/auth/OTPView.tsx
"use client";
import { useState } from 'react';
import { usePortal } from '../../context/PortalContext';

export function OTPView() {
  const { requestOTP, verifyOTP, otpState, logout } = usePortal();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleVerify = async () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) return;
    const res = await verifyOTP(fullCode);
    if (!res.success) setError(res.error);
  };

  const handleResend = async () => {
    if (!otpState || resendCooldown > 0) return;
    const res = await requestOTP(otpState.email, otpState.role, otpState.userId);
    if (res.success) setResendCooldown(60);
  };

  // Cooldown timer effect...

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 max-w-md w-full text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Enter OTP</h2>
        <p className="text-slate-500 mb-6">Sent to {otpState?.email}</p>
        <div className="flex gap-2 justify-center mb-6">
          {code.map((c, i) => (
            <input key={i} type="text" maxLength={1} value={c} onChange={e => { const n = [...code]; n[i] = e.target.value; setCode(n); if (c && i < 5) return; if (e.target.value && i < 5) document.querySelectorAll('input')[i+1]?.focus(); }} className="w-10 h-12 text-2xl text-center border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500" inputMode="numeric" autoComplete="one-time-code" />
          ))}
        </div>
        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
        <button onClick={handleVerify} disabled={code.some(c => !c)} className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50">Verify</button>
        <button onClick={handleResend} disabled={resendCooldown > 0} className="w-full mt-3 text-blue-600 hover:underline text-sm">{resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}</button>
        <button onClick={logout} className="w-full mt-3 text-slate-500 hover:underline text-sm">Back to Login</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Update LoginView to use OTP flow**
- Add email field for all roles
- On submit → call requestOTP → show OTPView
- Keep demo logins for quick testing

- [ ] **Step 7: Test full OTP flow**

---

### Task 5: Vercel Deployment Configuration

**Files:**
- Create: `vercel.ts` (or `vercel.json`)
- Modify: `package.json` - add build scripts
- Create: `.env.example` - environment variables template

**Interfaces:**
- Consumes: Next.js app
- Produces: Deployable Vercel project

- [ ] **Step 1: Create vercel.ts**
```ts
// vercel.ts
import { routes, type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  buildCommand: 'npm run build',
  framework: 'nextjs',
  devCommand: 'npm run dev',
  installCommand: 'npm install',
  regions: ['iad1'],
  functions: {
    'app/api/**/*.ts': { maxDuration: 30 }
  },
  headers: [
    routes.cacheControl('/icons/(.*)', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/manifest.json', { public: true, maxAge: '1 day' })
  ],
  rewrites: [
    routes.rewrite('/sw.js', '/sw.js')
  ]
};
```

- [ ] **Step 2: Create .env.example**
```env
# .env.example
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
# Add real email service vars when ready:
# SMTP_HOST=
# SMTP_PORT=
# SMTP_USER=
# SMTP_PASS=
# EMAIL_FROM=
```

- [ ] **Step 3: Test build locally**
```bash
npm run build
```

- [ ] **Step 4: Deploy to Vercel**
```bash
npm i -g vercel
vercel
# Follow prompts, link to GitHub repo for auto-deploy
```

---

### Task 6: Bug Fixes & Polish

**Files:**
- Various - fix any TypeScript errors, console warnings, UX issues

**Interfaces:**
- Consumes: All above
- Produces: Clean build, smooth UX

- [ ] **Step 1: Fix TypeScript errors** (run `npm run build` and fix all)
- [ ] **Step 2: Fix hydration mismatches** (ensure SSR-safe code)
- [ ] **Step 3: Add loading states** for OTP API calls
- [ ] **Step 4: Improve error messages** user-friendly
- [ ] **Step 5: Test all 4 roles** login → dashboard → logout
- [ ] **Step 6: Verify PWA install** on mobile Chrome
- [ ] **Step 7: Verify offline works** (devtools Application tab)

---

## Execution Order

1. Task 1 (PWA) → 2 (Mobile) → 3 (Download btn) → 4 (OTP) → 5 (Vercel) → 6 (Polish)

Each task independently testable. Task 4 depends on Task 1 (API routes need Next.js). Task 5 can run anytime after build passes.
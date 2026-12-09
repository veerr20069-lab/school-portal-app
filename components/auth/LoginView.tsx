// components/auth/LoginView.tsx - Professional Authentication Interface with Email OTP
"use client";

import { useState } from 'react';
import { usePortal } from '../../context/PortalContext';
import { Role } from '../../types/portal';
import { DownloadButton } from '../shared/DownloadButton';

export function LoginView() {
  const { login, settings, currentRole, logout } = usePortal();
  const [role, setRole] = useState<Role>('student');
  const [identifier, setIdentifier] = useState(''); // Roll No, Employee ID, Email
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authMode, setAuthMode] = useState<'password' | 'otp'>('password');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCooldown, setOtpCooldown] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (authMode === 'otp') {
      if (!identifier || !otp) {
        setError('Please enter both ID and OTP');
        return;
      }
      if (otp.length !== 6) {
        setError('Please enter the 6-digit OTP');
        return;
      }

      // Verify OTP via API
      try {
        const response = await fetch('/api/auth/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, otp, role }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.error || 'OTP verification failed');
          return;
        }
        // OTP verified, now login
        login(role, identifier);
      } catch {
        setError('Failed to verify OTP. Please try again.');
      }
      return;
    }

    // Password mode
    if (!identifier || !password) {
      setError('Please enter both ID and Password');
      return;
    }

    // Simulate authentication
    login(role, identifier);
  };

  const handleSendOTP = async () => {
    if (!identifier) {
      setError('Please enter your ID first');
      return;
    }

    setError('');
    setOtpSent(true);
    setOtpCooldown(60);

    // Simulate API call to send OTP
    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, role }),
      });
      if (!response.ok) throw new Error('Failed to send OTP');
    } catch {
      // Fallback for demo - simulate success
      console.log('OTP sent to', identifier);
    }

    const timer = setInterval(() => {
      setOtpCooldown(c => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  };

  const toggleAuthMode = () => {
    setAuthMode(prev => prev === 'password' ? 'otp' : 'password');
    setError('');
    setOtp('');
    setPassword('');
    setOtpSent(false);
    setOtpCooldown(0);
  };

  // Quick demo logins
  const demoLogins = [
    { label: "Admin", role: "admin" as Role, id: "admin@school.edu", pass: "admin123" },
    { label: "Student (Alex)", role: "student" as Role, id: "SA12001", pass: "student123" },
    { label: "Teacher (Dr. Jenkins)", role: "teacher" as Role, id: "EMP001", pass: "teacher123" },
    { label: "Parent of Alex", role: "student" as Role, id: "SA12001", pass: "parent123" },
  ];

  if (currentRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 safe-all">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 max-w-md w-full text-center touch-target">
          <img src={settings.logoUrl} alt="Logo" className="w-16 h-16 mx-auto mb-4 object-contain" />
          <h1 className="text-2xl font-bold text-slate-800 mb-1">{settings.name}</h1>
          <p className="text-slate-500 mb-6">{settings.tagline}</p>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-6">
            <p className="font-medium text-green-800">Logged in as: <span className="capitalize">{currentRole}</span></p>
            <p className="text-sm text-green-600">ID: {identifier}</p>
          </div>
          <button
            onClick={logout}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition touch-target"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  const getInputType = () => {
    if (role === 'admin') return 'email';
    if (role === 'teacher') return 'text';
    return 'text';
  };

  const getInputMode = () => {
    if (authMode === 'otp') return 'numeric';
    return 'text';
  };

  const getAutoComplete = () => {
    if (authMode === 'otp') return 'one-time-code';
    if (role === 'admin') return 'email';
    return 'username';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 safe-all">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 max-w-md w-full">
        <div className="text-center mb-6">
          <img src={settings.logoUrl} alt="Logo" className="w-14 h-14 mx-auto mb-3 object-contain" />
          <h1 className="text-xl font-bold text-slate-800">{settings.name}</h1>
          <p className="text-slate-500 text-sm">{settings.tagline}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Login As</label>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value as Role);
                setIdentifier('');
                setPassword('');
                setOtp('');
                setError('');
                setOtpSent(false);
                setOtpCooldown(0);
              }}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent touch-target"
            >
              <option value="admin">Administrator / Principal</option>
              <option value="teacher">Teacher / Class Incharge</option>
              <option value="student">Student</option>
              <option value="parent">Parent</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {role === 'admin' ? 'Email Address' : role === 'teacher' ? 'Employee ID' : 'Roll Number'}
            </label>
            <input
              type={getInputType()}
              inputMode={getInputMode()}
              autoComplete={getAutoComplete()}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={role === 'admin' ? 'admin@school.edu' : role === 'teacher' ? 'EMP001' : 'SA12001'}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent touch-target"
              required
            />
          </div>

          {authMode === 'password' ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent touch-target"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">One-Time Password (OTP)</label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent touch-target text-center text-lg tracking-widest font-mono"
                required
              />
              {!otpSent && (
                <button
                  type="button"
                  onClick={handleSendOTP}
                  className="mt-2 w-full text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Send OTP to registered email/phone
                </button>
              )}
              {otpSent && (
                <div className="mt-2 text-sm text-slate-600 text-center">
                  OTP sent! Resend in {otpCooldown}s
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition touch-target"
          >
            {authMode === 'otp' ? 'Verify OTP' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={toggleAuthMode}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {authMode === 'password' ? 'Use OTP instead' : 'Use Password instead'}
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200">
          <p className="text-sm text-slate-500 text-center mb-3">Demo Credentials</p>
          <div className="space-y-2">
            {demoLogins.map((demo, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setRole(demo.role);
                  setIdentifier(demo.id);
                  setPassword(demo.pass);
                  setOtp('');
                  setError('');
                  setAuthMode('password');
                  setOtpSent(false);
                  setOtpCooldown(0);
                }}
                className="w-full text-left p-3 text-sm bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition touch-target"
              >
                <span className="font-medium block">{demo.label}</span>
                <span className="text-xs text-slate-500">ID: <code className="bg-slate-200 px-1 rounded">{demo.id}</code> / Pass: <code className="bg-slate-200 px-1 rounded">{demo.pass}</code></span>
              </button>
            ))}
          </div>
        </div>

        {/* Download / Install Button */}
        <DownloadButton />
      </div>
    </div>
  );
}

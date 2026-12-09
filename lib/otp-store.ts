// lib/otp-store.ts - OTP storage utility
// In-memory store for demo (use Redis/database in production)
const otpStore = new Map<string, { otp: string; expires: number; attempts: number }>();

export function storeOTP(identifier: string, role: string, otp: string) {
  const key = `${role}:${identifier}`;
  otpStore.set(key, {
    otp,
    expires: Date.now() + 5 * 60 * 1000, // 5 minutes
    attempts: 0
  });
}

export function getOTP(identifier: string, role: string) {
  const key = `${role}:${identifier}`;
  return otpStore.get(key);
}

export function deleteOTP(identifier: string, role: string) {
  const key = `${role}:${identifier}`;
  otpStore.delete(key);
}

export function incrementAttempts(identifier: string, role: string) {
  const key = `${role}:${identifier}`;
  const stored = otpStore.get(key);
  if (stored) {
    stored.attempts += 1;
    otpStore.set(key, stored);
  }
}
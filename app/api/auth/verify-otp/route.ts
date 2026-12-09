// app/api/auth/verify-otp/route.ts - Verify OTP
import { NextRequest, NextResponse } from 'next/server';
import { getOTP, deleteOTP, incrementAttempts } from '@/lib/otp-store';

export async function POST(request: NextRequest) {
  try {
    const { identifier, otp, role } = await request.json();

    if (!identifier || !otp || !role) {
      return NextResponse.json(
        { error: 'Missing identifier, OTP, or role' },
        { status: 400 }
      );
    }

    const stored = getOTP(identifier, role);

    if (!stored) {
      return NextResponse.json(
        { error: 'OTP not found or expired. Please request a new one.' },
        { status: 400 }
      );
    }

    if (Date.now() > stored.expires) {
      deleteOTP(identifier, role);
      return NextResponse.json(
        { error: 'OTP has expired. Please request a new one.' },
        { status: 400 }
      );
    }

    if (stored.attempts >= 3) {
      deleteOTP(identifier, role);
      return NextResponse.json(
        { error: 'Too many failed attempts. Please request a new OTP.' },
        { status: 400 }
      );
    }

    if (stored.otp !== otp) {
      incrementAttempts(identifier, role);
      return NextResponse.json(
        { error: `Invalid OTP. ${3 - stored.attempts - 1} attempts remaining.` },
        { status: 400 }
      );
    }

    // OTP verified successfully
    deleteOTP(identifier, role);

    return NextResponse.json({
      success: true,
      message: 'OTP verified successfully'
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to verify OTP' },
      { status: 500 }
    );
  }
}
// app/api/auth/send-otp/route.ts - Send OTP via email
import { NextRequest, NextResponse } from 'next/server';
import { storeOTP } from '@/lib/otp-store';

export async function POST(request: NextRequest) {
  try {
    const { identifier, role } = await request.json();

    if (!identifier || !role) {
      return NextResponse.json(
        { error: 'Missing identifier or role' },
        { status: 400 }
      );
    }

    // In production, integrate with email service (SendGrid, Resend, Nodemailer, etc.)
    // For now, generate a 6-digit OTP and store it temporarily
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP in memory (in production, use Redis or database with TTL)
    storeOTP(identifier, role, otp);

    // This is a demo implementation
    console.log(`OTP for ${identifier} (${role}): ${otp}`);

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In production, send actual email:
    // await sendEmail({
    //   to: identifier,
    //   subject: 'Your School Portal OTP',
    //   text: `Your OTP is: ${otp}. Valid for 5 minutes.`,
    // });

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      // For demo only - remove in production
      demoOtp: otp
    });
  } catch (error) {
    console.error('Send OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to send OTP' },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import {
  SUPER_ADMIN_EMAIL,
  verifyPassword,
  generateToken,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

// In-memory admin password hash (defaults to bcrypt hash of "Geetorus@2026")
let currentAdminPasswordHash = "$2b$10$2x8MrbHi9v84i7GeISfFw.Q7DXLMCbbiX0KLRChlAP480zi1kwxB2";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.ip || "127.0.0.1";
    const rateCheck = checkRateLimit(ip);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many login attempts. Please try again in ${rateCheck.retryAfterSec} seconds.`,
        },
        { status: 429 }
      );
    }

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Invalid credentials. Please enter email and password." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Verify email matches geetorus@gmail.com and password matches salted bcrypt hash
    const isEmailValid = normalizedEmail === SUPER_ADMIN_EMAIL.toLowerCase();
    const isPasswordValid = verifyPassword(password, currentAdminPasswordHash);

    if (!isEmailValid || !isPasswordValid) {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { error: "Invalid credentials. Unauthorized access prohibited." },
        { status: 401 }
      );
    }

    // Successful Login
    clearRateLimit(ip);
    const token = generateToken({ email: SUPER_ADMIN_EMAIL, role: "super_admin" });

    const response = NextResponse.json({
      success: true,
      message: "Super Admin authenticated successfully.",
      user: { email: SUPER_ADMIN_EMAIL, role: "super_admin" },
      token,
    });

    // Set secure HTTP-Only cookie for 24h
    response.cookies.set({
      name: "admin_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (err: any) {
    return NextResponse.json(
      { error: "An unexpected error occurred during authentication." },
      { status: 500 }
    );
  }
}

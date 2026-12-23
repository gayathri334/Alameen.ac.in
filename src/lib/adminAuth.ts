import bcrypt from "bcryptjs";
import crypto from "crypto";

const JWT_SECRET = process.env.ADMIN_JWT_SECRET || "al-ameen-super-admin-geetorus-secret-key-2026";

// Initial Super Admin Account Email
export const SUPER_ADMIN_EMAIL = "geetorus@gmail.com";

// Store salted bcrypt hash of initial default password "Geetorus@2026"
// Hash generated via bcrypt.hashSync("Geetorus@2026", 10)
let INITIAL_PASSWORD_HASH = "$2b$10$2x8MrbHi9v84i7GeISfFw.Q7DXLMCbbiX0KLRChlAP480zi1kwxB2";

// In-memory rate limiting map: ip -> { count: number, resetAt: number }
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string): { allowed: boolean; remainingAttempts: number; retryAfterSec?: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 0, resetAt: now + 15 * 60 * 1000 }); // 15 min window
    return { allowed: true, remainingAttempts: 5 };
  }

  if (entry.count >= 5) {
    const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, remainingAttempts: 0, retryAfterSec };
  }

  return { allowed: true, remainingAttempts: 5 - entry.count };
}

export function recordFailedAttempt(ip: string) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (entry) {
    entry.count += 1;
  } else {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  }
}

export function clearRateLimit(ip: string) {
  loginAttempts.delete(ip);
}

// Generate salted bcrypt hash for a new password
export function hashPassword(plainPassword: string): string {
  return bcrypt.hashSync(plainPassword, 10);
}

// Compare plain password with stored bcrypt hash
export function verifyPassword(plainPassword: string, storedHash: string): boolean {
  try {
    return bcrypt.compareSync(plainPassword, storedHash);
  } catch (err) {
    return false;
  }
}

// Generate signed session token using Node crypto HMAC-SHA256
export function generateToken(payload: { email: string; role: string }): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours
    })
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64url");

  return `${header}.${body}.${signature}`;
}

// Verify signed session token
export function verifyToken(token: string): { valid: boolean; payload?: any } {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return { valid: false };

    const [header, body, signature] = parts;
    const expectedSig = crypto
      .createHmac("sha256", JWT_SECRET)
      .update(`${header}.${body}`)
      .digest("base64url");

    if (signature !== expectedSig) return { valid: false };

    const decodedBody = JSON.parse(Buffer.from(body, "base64url").toString("utf-8"));
    if (decodedBody.exp && decodedBody.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }

    return { valid: true, payload: decodedBody };
  } catch (err) {
    return { valid: false };
  }
}

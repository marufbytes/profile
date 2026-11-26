import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

const COOKIE_NAME = "maruf_admin_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "maruf-ahammed-portfolio-super-secret-jwt-key-2026";
  return new TextEncoder().encode(secret);
}

export interface AdminSessionPayload {
  email: string;
  role: "admin";
}

export async function signAdminToken(payload: AdminSessionPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (payload.role === "admin" && typeof payload.email === "string") {
      return {
        email: payload.email,
        role: "admin",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function verifyAdminCredentials(
  emailInput: string,
  passwordInput: string
): Promise<boolean> {
  const expectedEmail = (
    process.env.ADMIN_EMAIL || "marufahammed496@gmail.com"
  )
    .trim()
    .toLowerCase();
  const expectedPassword =
    process.env.ADMIN_PASSWORD || "ChangeThisStrongPassword123!";

  if (emailInput.trim().toLowerCase() !== expectedEmail) {
    return false;
  }

  // Support both bcrypt-hashed passwords in ADMIN_PASSWORD and raw passwords (hashed & verified via bcryptjs)
  if (
    expectedPassword.startsWith("$2a$") ||
    expectedPassword.startsWith("$2b$") ||
    expectedPassword.startsWith("$2y$")
  ) {
    return await bcrypt.compare(passwordInput, expectedPassword);
  }

  const runtimeHash = await bcrypt.hash(expectedPassword, 10);
  return await bcrypt.compare(passwordInput, runtimeHash);
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifyAdminToken(token);
}

export async function setAdminSessionCookie(email: string): Promise<void> {
  const token = await signAdminToken({ email, role: "admin" });
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export { COOKIE_NAME };

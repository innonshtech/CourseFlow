import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { JwtPayload } from "@/types/auth";
import { ApiError } from "@/types/api";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret";
const TOKEN_EXPIRY = "7d";
export const AUTH_COOKIE_NAME = "token";

/**
 * Generates a signed JWT containing user id, email, and role.
 */
export function generateToken(payload: JwtPayload): string {
  const secret = JWT_SECRET;
  if (!secret) {
    throw ApiError.internal("JWT Secret is not configured in environment");
  }

  // Remove standard jwt claims if present in payload before signing new payload
  const { id, email, role } = payload;

  return jwt.sign({ id, email, role }, secret, {
    expiresIn: TOKEN_EXPIRY,
  });
}

/**
 * Verifies a JWT and returns the decoded JwtPayload if valid.
 */
export function verifyToken(token: string): JwtPayload | null {
  try {
    const secret = JWT_SECRET;
    if (!secret) return null;

    const decoded = jwt.verify(token, secret) as JwtPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Sets the JWT token in an HTTP-only, secure cookie.
 */
export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  });
}

/**
 * Removes the authentication cookie cleanly across all browser path scopes.
 */
export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  try {
    cookieStore.delete(AUTH_COOKIE_NAME);
  } catch {}
  try {
    cookieStore.set(AUTH_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });
  } catch {}
}

/**
 * Retrieves the authentication token from cookies.
 */
export async function getTokenFromCookies(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value;
}

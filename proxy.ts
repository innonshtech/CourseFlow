import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/utils/jwt";
import { Role } from "@/types/auth";

interface TokenPayload {
  id: string;
  email: string;
  role: Role;
  exp: number;
}

function parseJwt(token: string): TokenPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const payloadB64 = parts[1];
    const base64 = payloadB64.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    const payload = JSON.parse(jsonPayload) as TokenPayload;

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null;
    }

    if (!payload.id || !payload.email || !payload.role) {
      return null;
    }

    if (![Role.STUDENT, Role.CREATOR, Role.ADMIN].includes(payload.role)) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

const PROTECTED_PREFIXES = ["/student", "/creator", "/admin", "/dashboard"];
const AUTH_ONLY_PREFIXES = ["/login", "/register", "/forgot-password", "/reset-password"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const rawCookie = request.cookies.get(AUTH_COOKIE_NAME);
  const token = rawCookie?.value;
  const payload = token ? parseJwt(token) : null;

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const isAuthOnly = AUTH_ONLY_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (token && !payload) {
    let response: NextResponse;
    if (isProtected) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      response = NextResponse.redirect(loginUrl);
    } else {
      response = NextResponse.next();
    }
    response.cookies.delete(AUTH_COOKIE_NAME);
    response.cookies.set(AUTH_COOKIE_NAME, "", {
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });
    return response;
  }

  if (!payload) {
    if (isProtected) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (isAuthOnly) {
    const dashboardPath =
      payload.role === Role.ADMIN
        ? "/admin/dashboard"
        : payload.role === Role.CREATOR
        ? "/creator/dashboard"
        : "/student/dashboard";
    return NextResponse.redirect(new URL(dashboardPath, request.url));
  }

  if (pathname.startsWith("/admin") && payload.role !== Role.ADMIN) {
    const dashboardPath = payload.role === Role.CREATOR ? "/creator/dashboard" : "/student/dashboard";
    return NextResponse.redirect(new URL(dashboardPath, request.url));
  }

  if (pathname.startsWith("/creator") && payload.role !== Role.CREATOR && payload.role !== Role.ADMIN) {
    return NextResponse.redirect(new URL("/student/dashboard", request.url));
  }

  if (pathname.startsWith("/student") && payload.role !== Role.STUDENT && payload.role !== Role.ADMIN) {
    return NextResponse.redirect(new URL("/creator/dashboard", request.url));
  }

  if (pathname === "/dashboard" || pathname === "/dashboard/") {
    const targetDashboard =
      payload.role === Role.ADMIN
        ? "/admin/dashboard"
        : payload.role === Role.CREATOR
        ? "/creator/dashboard"
        : "/student/dashboard";
    return NextResponse.redirect(new URL(targetDashboard, request.url));
  }

  if (pathname === "/student" || pathname === "/student/") {
    return NextResponse.redirect(new URL("/student/dashboard", request.url));
  }

  if (pathname === "/creator" || pathname === "/creator/") {
    return NextResponse.redirect(new URL("/creator/dashboard", request.url));
  }

  if (pathname === "/admin" || pathname === "/admin/") {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/creator",
    "/creator/:path*",
    "/student",
    "/student/:path*",
    "/dashboard",
    "/dashboard/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const sessionCookie = req.cookies.get("auth_token");
  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  const isProtectedRoute =
    pathname.startsWith("/preview") ||
    pathname.startsWith("/builder") ||
    pathname.startsWith("/dashboard");

  if (!sessionCookie && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (sessionCookie && isProtectedRoute) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_LARAVEL_API_URL}/user`,
        {
          headers: { Authorization: `Bearer ${sessionCookie.value}` },
        },
      );
      if (res.status === 401 || res.status === 500) {
        const response = NextResponse.redirect(new URL("/login", req.url));
        response.cookies.delete("auth_token");
        return response;
      }
    } catch (error) {
      return NextResponse.next();
    }
  }

  if (sessionCookie && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/dashboard/:path*",
    "/preview/:path*",
    "/builder/:path*",
    "/register",
  ],
};

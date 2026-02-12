import { NextResponse } from "next/server";

export function middleware(req) {
  const adminAuth = req.cookies.get("admin_auth");
  const pathname = req.nextUrl.pathname;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") && !adminAuth) {
    return NextResponse.redirect(
      new URL("/admin/login", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

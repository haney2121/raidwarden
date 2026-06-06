import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  // Only proxy API calls to your Express server
  if (url.pathname.startsWith("/api/discord")) {
    const cookie = req.cookies.get("connect.sid");

    // Attach cookie to request headers
    const headers = new Headers(req.headers);
    if (cookie) headers.set("cookie", `connect.sid=${cookie}`);

    // Proxy the request to Express
    const res = await fetch(`http://localhost:3001${url.pathname}${url.search}`, {
      method: req.method,
      headers,
      body: req.body ? await req.text() : undefined,
    });

    const response = NextResponse.next();

    // Copy set-cookie headers back to the client
    const setCookie = res.headers.get("set-cookie");
    if (setCookie) {
      response.headers.set("set-cookie", setCookie);
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/discord/:path*",
};

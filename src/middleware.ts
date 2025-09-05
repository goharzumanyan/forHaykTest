import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();
    const response = NextResponse.next();
    response.headers.set("x-full-url", url.toString()); // Store full URL in a custom header
    return response;
}

export const config = {
    matcher: "/:path*",
};

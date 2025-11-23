import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./app/lib/auth";

export function middleware(req: NextRequest) {

	const PUBLIC_ROUTES = ["/", "/login", "/register"];
	const PRIVATE_ROUTES = ["/dashboard"];

	const token = req.cookies.get("accessToken")?.value;
	const path = req.nextUrl.pathname;

	const isPublic = PUBLIC_ROUTES.some((route) =>
		path === route || path.startsWith(`${route}/`)
	);

	const isPrivate = PRIVATE_ROUTES.some((route) =>
		path === route || path.startsWith(`${route}/`)
	);

	if (isPrivate) {
		if (!token) {
			return NextResponse.redirect(new URL("/", req.url));
		}

		try {
			verifyToken(token);
			return NextResponse.next();
		} catch {
			return NextResponse.redirect(new URL("/", req.url));
		}
	}

	if (isPublic && token) {
		try {
			verifyToken(token);
			return NextResponse.redirect(new URL("/dashboard", req.url));
		} catch {
			return NextResponse.next();
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/dashboard/:path*", "/", "/login/:path*", "/register/:path*"],
	runtime: "nodejs",
};
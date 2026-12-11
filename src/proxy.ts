import { NextResponse, type NextRequest } from "next/server";

/**
 * Sends visitors without a language prefix to /de (default) or /en when their
 * browser prefers English. Everything else passes through untouched.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (/^\/(de|en)(\/|$)/.test(pathname)) return NextResponse.next();
  const accept = request.headers.get("accept-language") || "";
  const prefersEnglish = /^en\b/i.test(accept.trim()) && !/\bde\b/i.test(accept.split(",")[0]);
  const locale = prefersEnglish ? "en" : "de";
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip API routes, Next internals, static files and metadata routes
  matcher: ["/((?!api|_next|brand|images|qr|favicon|icon|apple-icon|robots.txt|sitemap.xml|.*\\.[a-z0-9]+$).*)"],
};

import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware({
  ...routing,
  localeDetection: false,
});

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("access_token")?.value;

  const isAuthPage = /^\/(?:[a-z]{2}(?:-[A-Z]{2})?\/)?(sign-in|sign-up)/.test(
    pathname,
  );

  if (isAuthPage && accessToken) {
    return NextResponse.redirect(new URL("/app", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/", "/(vi|en)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};

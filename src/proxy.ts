import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

export function proxy(request: NextRequest) {
  // French is the default for every new visitor, whatever the browser language.
  // A language the visitor has chosen is still honoured through the cookie.
  const headers = new Headers(request.headers);
  headers.delete("accept-language");
  return handleI18n(new NextRequest(request.url, { headers, method: request.method }));
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};

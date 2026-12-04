import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * A new visitor gets the browser's preferred language when it is French,
 * English or Arabic, and French otherwise. A language chosen with the
 * switcher is kept in a cookie and takes precedence.
 */
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};

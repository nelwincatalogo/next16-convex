import { convexAuthNextjsProxy, nextjsProxyRedirect } from "@/lib/convexAuth";

const PROTECTED_PATHS = ["/dashboard", "/todo"];
const AUTH_PATHS = ["/sign-in", "/sign-up"];

const matches = (pathname: string, paths: string[]) =>
  paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

export default convexAuthNextjsProxy(async (request, { isAuthenticated }) => {
  const { pathname } = request.nextUrl;

  if (matches(pathname, PROTECTED_PATHS) && !(await isAuthenticated())) {
    return nextjsProxyRedirect(request, "/sign-in");
  }

  if (matches(pathname, AUTH_PATHS) && (await isAuthenticated())) {
    return nextjsProxyRedirect(request, "/dashboard");
  }
});

export const config = {
  // Keep `/auth` (sign-in, refresh and sign-out handlers) out of the proxy.
  matcher: ["/((?!auth(?:/|$)|_next/static|_next/image|favicon.ico).*)"],
};

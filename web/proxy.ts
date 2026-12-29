import { NextResponse, type NextRequest } from "next/server";
import { ACCESS, cookieOptions, getTokens, readToken, REFRESH } from "@/lib/tokens";

/** Keeps a signed-in person signed in: access tokens last an hour and are renewed here. Permissions are checked by the pages and the database. */
export async function proxy(req: NextRequest) {
  if ((readToken(req.cookies.get(ACCESS)?.value).exp ?? 0) > Date.now() / 1000 + 30) return NextResponse.next();
  const refresh = req.cookies.get(REFRESH)?.value;
  let t = null;
  if (refresh) try { t = await getTokens("refresh_token", { refresh_token: refresh }); } catch { return new NextResponse("The records service is not reachable. Please try again in a minute.", { status: 503 }); }
  if (!t) {
    const out = NextResponse.redirect(new URL("/login", req.url), 303);
    out.cookies.delete(ACCESS); out.cookies.delete(REFRESH);
    return out;
  }
  req.cookies.set(ACCESS, t.access_token); req.cookies.set(REFRESH, t.refresh_token);
  const out = NextResponse.next({ request: { headers: req.headers } });
  out.cookies.set(ACCESS, t.access_token, cookieOptions); out.cookies.set(REFRESH, t.refresh_token, cookieOptions);
  return out;
}
export const config = { matcher: "/portal/:path*" };

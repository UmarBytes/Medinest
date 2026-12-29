import "server-only";
import { authUrl } from "./tokens";

export const VERIFIER = "mn_google";
/** Path is limited to app/auth, where the sign-in starts and ends. */
export const verifierCookie = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/auth", maxAge: 10 * 60 } as const;

/** Whether Google is switched on in Supabase (Authentication > Sign In / Providers). The button is hidden until it is. */
export async function googleIsOn() {
  try {
    const r = await fetch(authUrl("settings"), { headers: { apikey: process.env.SUPABASE_SECRET_KEY ?? "" }, next: { revalidate: 60 }, signal: AbortSignal.timeout(4_000) });
    return r.ok && (await r.json()).external?.google === true;
  } catch { return false; }
}
export const googleProblems: Record<string, string> = {
  unknown: "This Google account has no login here. Use the email address you gave us, or ask us to add you.",
  admin: "Admins log in with their email and password.",
  off: "This login is not active. Please contact us.",
  failed: "Google login did not finish. Please try again.",
};

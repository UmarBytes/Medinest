import { createHash, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { VERIFIER, verifierCookie } from "@/lib/google";
import { authUrl } from "@/lib/tokens";

/** Sends the visitor to Google. The secret kept in the cookie proves that the same browser comes back. */
export function GET(req: NextRequest) {
  const verifier = randomBytes(48).toString("base64url");
  const query = new URLSearchParams({
    provider: "google", redirect_to: `${req.nextUrl.origin}/auth/callback`, prompt: "select_account",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "s256",
  });
  const out = NextResponse.redirect(authUrl(`authorize?${query}`), 303);
  out.cookies.set(VERIFIER, verifier, verifierCookie);
  out.headers.set("Cache-Control", "no-store");
  return out;
}

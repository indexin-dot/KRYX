import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
const COOKIE = "kryx_session";
const ttl = 12 * 60 * 60 * 1000;
function signature(expires: string) { const secret = process.env.AUTH_SECRET; if (!secret || secret.length < 32) throw new Error("AUTH_SECRET must contain at least 32 characters"); return createHmac("sha256", secret).update(expires).digest("hex"); }
export function verifyToken(token?: string) { if (!token) return false; const [expires, sig] = token.split("."); if (!expires || !sig || Number(expires) < Date.now()) return false; const expected = signature(expires); const a = Buffer.from(sig); const b = Buffer.from(expected); return a.length === b.length && timingSafeEqual(a,b); }
export async function isAuthenticated() { const jar = await cookies(); return verifyToken(jar.get(COOKIE)?.value); }
export async function requireAuth() { if (!(await isAuthenticated())) redirect("/login"); }
export function makeSession() { const expires = String(Date.now() + ttl); return expires + "." + signature(expires); }
export const sessionCookie = COOKIE;

import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { makeSession, sessionCookie } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(req: Request) { try { const { password } = await req.json(); const expected = process.env.KRYX_PASSWORD; if (!expected || typeof password !== "string") return NextResponse.json({error:"Access is not configured."},{status:503}); const a=Buffer.from(password); const b=Buffer.from(expected); if(a.length!==b.length || !timingSafeEqual(a,b)) return NextResponse.json({error:"Incorrect password."},{status:401}); const res=NextResponse.json({ok:true}); res.cookies.set(sessionCookie,makeSession(),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:43200}); return res; } catch { return NextResponse.json({error:"Invalid request."},{status:400}); } }

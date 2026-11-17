import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const expected = process.env.HUB_PASSWORD
  const { password } = await req.json().catch(() => ({ password: "" }))
  if (!expected || password !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set("auth", expected, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 dias
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  })
  return res
}

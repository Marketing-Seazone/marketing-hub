import { NextRequest, NextResponse } from "next/server"

export default function proxy(req: NextRequest) {
  if (process.env.NODE_ENV === "development") return NextResponse.next()

  const auth = req.cookies.get("auth")?.value
  const { pathname } = req.nextUrl

  // Libera página de login, a rota que faz o login e assets públicos
  if (pathname === "/login" || pathname === "/api/login" || pathname.startsWith("/logos/")) {
    return NextResponse.next()
  }

  const password = process.env.HUB_PASSWORD
  if (!password || auth !== password) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}

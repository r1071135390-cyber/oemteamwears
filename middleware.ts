import { NextResponse, type NextRequest } from "next/server";

const WWW_HOST = "www.oemteamwears.com";

/** Canonicalize the apex domain to www (301) to avoid duplicate indexing. */
export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (host === "oemteamwears.com") {
    const url = req.nextUrl.clone();
    url.protocol = "https:";
    url.host = WWW_HOST;
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

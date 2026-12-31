import { NextResponse, type NextRequest } from "next/server";
import { cities } from "./lib/cities";

// Keep public, city-specific URLs separate from the internal Next.js routes.
export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase().split(":")[0];
  const pathname = request.nextUrl.pathname;
  const path = `${pathname}${request.nextUrl.search}`;

  if (host === "www.mv33.ru") {
    return NextResponse.redirect(`https://mv33.ru${path}`, 308);
  }

  // Internal route paths must never be indexable on any public host.
  if (host === "mv33.ru" || host === "vladimir.mv33.ru" || cities.some((city) => city.host === host)) {
    for (const city of cities) {
      if (pathname === `/${city.slug}` || pathname === `/${city.slug}/`) {
        return NextResponse.redirect(`${city.path}${request.nextUrl.search}`, 308);
      }
      if (pathname === `/${city.slug}/trezvyj-voditel`) {
        return NextResponse.redirect(`${city.path}trezvyj-voditel${request.nextUrl.search}`, 308);
      }
    }
  }

  if (host === "vladimir.mv33.ru") {
    return NextResponse.redirect(`https://mv33.ru${path}`, 308);
  }

  if (host === "mv33.ru") return NextResponse.next();

  const region = cities.find((item) => item.host === host);
  if (!region) return NextResponse.next();

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${region.slug}`;
    return NextResponse.rewrite(url);
  }
  if (pathname === "/trezvyj-voditel") {
    const url = request.nextUrl.clone();
    url.pathname = `/${region.slug}/trezvyj-voditel`;
    return NextResponse.rewrite(url);
  }
  // Non-regional content lives only on the main domain.
  if (pathname.startsWith("/blog/") || pathname === "/oferta" || pathname === "/privacy") {
    return NextResponse.redirect(`https://mv33.ru${path}`, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/|images/|icons/|favicon.ico|sitemap.xml|robots.txt).*)"],
};

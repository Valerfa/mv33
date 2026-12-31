import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { cityByHost } from "@/lib/cities";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const region = cityByHost((await headers()).get("host"));
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${region.path}sitemap.xml`,
  };
}

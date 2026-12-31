import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { cityByHost } from "@/lib/cities";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const region = cityByHost((await headers()).get("host"));
  const pages: MetadataRoute.Sitemap = [
    { url: region.path },
    { url: `${region.path}trezvyj-voditel` },
  ];
  if (region.name === "Владимир") {
    pages.push(
      { url: "https://mv33.ru/blog/chto-takoe-trezvyj-voditel" },
      { url: "https://mv33.ru/oferta" },
      { url: "https://mv33.ru/privacy" },
    );
  }
  return pages;
}

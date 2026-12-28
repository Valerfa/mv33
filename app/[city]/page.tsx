import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityHome from "@/components/CityHome";
import { cities } from "@/lib/cities";

const cityPages = cities.filter((city) => city.path !== "/");

export const dynamicParams = false;

export function generateStaticParams() {
  return cityPages.map((city) => ({ city: city.path.slice(1) }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = cityPages.find((item) => item.path === `/${slug}`);
  if (!city) return {};
  return {
    title: `Услуги водителей ${city.inCity} — Мой водитель 33`,
    description: `Услуги водителей ${city.inCity}: трезвый водитель, перегон авто, личный водитель и автоняня.`,
    alternates: { canonical: `https://mv33.ru${city.path}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = cityPages.find((item) => item.path === `/${slug}`);
  if (!city) notFound();
  return <CityHome city={city.name} />;
}

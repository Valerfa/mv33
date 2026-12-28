import CityHome from "@/components/CityHome";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Услуги водителей во Владимире — Мой водитель 33",
  description: "Услуги водителей во Владимире: трезвый водитель, перегон авто, личный водитель, автоняня, такси и доставка вещей.",
  alternates: { canonical: "https://mv33.ru/" },
};

export default function HomePage() {
  return <CityHome city="Владимир" />;
}

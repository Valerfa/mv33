import type { Metadata } from "next";
import CityHome from "@/components/CityHome";

export const metadata: Metadata = {
  title: "Услуги водителей во Владимире — Мой водитель 33",
  description: "Услуги водителей во Владимире: трезвый водитель, перегон авто, личный водитель, автоняня, такси и доставка вещей.",
  alternates: { canonical: "https://mv33.ru/" },
};
export default function HomePage() {
  return (
    <CityHome
      city="Владимир"
      availableServices={["Трезвый водитель", "Перегон авто", "Личный водитель", "Автоняня", "Такси", "Доставка малогабаритных вещей"]}
      regionIntro="Во Владимире доступны шесть услуг: трезвый водитель, перегон авто, личный водитель, автоняня, такси и доставка малогабаритных вещей. Тарифы на трезвого водителя приведены ниже."
    />
  );
}

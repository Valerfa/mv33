import type { Metadata } from "next";
import CityHome from "@/components/CityHome";

export const metadata: Metadata = {
  title: "Услуги водителей в Иваново — Мой водитель 33",
  description: "Услуги водителей в Иваново: трезвый водитель, перегон авто, личный водитель, автоняня, такси и доставка малогабаритных вещей.",
  alternates: { canonical: "https://ivanovo.mv33.ru/" },
};

export default function IvanovoPage() {
  return (
    <CityHome
      city="Иваново"
      availableServices={["Трезвый водитель", "Перегон авто", "Личный водитель", "Автоняня", "Такси", "Доставка малогабаритных вещей"]}
      regionIntro="В Иваново доступны услуги водителей, такси и доставка малогабаритных вещей. Выберите нужную услугу ниже и уточните детали поездки по телефону."
    />
  );
}

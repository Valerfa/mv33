import type { Metadata } from "next";
import CityHome from "@/components/CityHome";

export const metadata: Metadata = {
  title: "Услуги водителей в Суздале — Мой водитель 33",
  description: "Услуги водителей в Суздале: трезвый водитель, перегон авто, личный водитель, автоняня, такси и доставка малогабаритных вещей.",
  alternates: { canonical: "https://suzdal.mv33.ru/" },
};

export default function SuzdalPage() {
  return (
    <CityHome
      city="Суздаль"
      availableServices={["Трезвый водитель", "Перегон авто", "Личный водитель", "Автоняня", "Такси", "Доставка малогабаритных вещей"]}
      regionIntro="В Суздале можно обратиться за услугами водителя, заказать такси или доставку малогабаритных вещей. Состав услуг указан ниже; детали заказа уточняйте по телефону."
    />
  );
}

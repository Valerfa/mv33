import type { Metadata } from "next";
import CityHome from "@/components/CityHome";

export const metadata: Metadata = {
  title: "Услуги водителей в Москве — Мой водитель 33",
  description: "Услуги водителей в Москве: трезвый водитель, перегон авто, личный водитель и автоняня.",
  alternates: { canonical: "https://moskva.mv33.ru/" },
};

export default function MoscowPage() {
  return (
    <CityHome
      city="Москва"
      availableServices={["Трезвый водитель", "Перегон авто", "Личный водитель", "Автоняня"]}
      regionIntro="В Москве можно заказать трезвого водителя, перегон автомобиля, личного водителя и автоняню. Такси и доставку малогабаритных вещей здесь не оказываем."
    />
  );
}

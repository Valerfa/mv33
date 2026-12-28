import Image from "next/image";
import { cities, type City } from "./CitySelector";

const services = [
  { name: "Трезвый водитель", description: "Поездка на вашем автомобиле с водителем.", image: "/images/services/trezvy_voditel.png" },
  { name: "Перегон авто", description: "Доставка автомобиля в нужное место.", image: "/images/services/peregon_avto.png" },
  { name: "Личный водитель", description: "Услуги личного водителя.", image: "/images/services/lichny_voditel.png" },
  { name: "Автоняня", description: "Услуги автоняни.", image: "/images/services/avtonyanya.png" },
  { name: "Такси", description: "Поездки на такси.", image: "/images/services/taksi.png", unavailableInMoscow: true },
  { name: "Доставка малогабаритных вещей", description: "Доставка небольших вещей.", image: "/images/small-item-delivery-illustration-v2.png", unavailableInMoscow: true },
];

export default function Services({ city }: { city: City }) {
  const location = cities.find((item) => item.name === city)?.inCity;

  return (
    <section id="services" className="px-4 md:px-8 lg:px-12 py-12 md:py-16 scroll-mt-4">
      <p className="text-sm font-medium text-black/50 mb-3">Услуги</p>
      <h2 className="heading text-black mb-8">Наши услуги {location}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.filter((service) => city !== "Москва" || !service.unavailableInMoscow).map((service) => (
          <article key={service.name} className="flex flex-col overflow-hidden rounded-2xl bg-smoke">
            <div className="relative aspect-square w-full">
              <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-black">{service.name}</h3>
              <p className="mt-3 text-black/70">{service.description}</p>
              <a href="tel:+79203669096" className="mt-auto pt-6 font-medium underline underline-offset-4 text-black">
                Уточнить по телефону <span className="sr-only">— {service.name}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

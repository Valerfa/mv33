import Image from "next/image";
import HeadsetIcon from "./HeadsetIcon";
import { cities, type City } from "@/lib/cities";

const services = [
  { name: "Трезвый водитель", description: "Поездка на вашем автомобиле с водителем.", image: "/images/services/trezvy_voditel.png" },
  { name: "Перегон авто", description: "Доставка автомобиля в нужное место.", image: "/images/services/peregon_avto.png" },
  { name: "Личный водитель", description: "Услуги личного водителя.", image: "/images/services/lichny_voditel.png" },
  { name: "Автоняня", description: "Услуги автоняни.", image: "/images/services/avtonyanya.png" },
  { name: "Такси", description: "Поездки на такси.", image: "/images/services/taksi.png" },
  { name: "Доставка малогабаритных вещей", description: "Доставка небольших вещей.", image: "/images/services/dostavka.png" },
] as const;

export type ServiceName = (typeof services)[number]["name"];

export default function Services({ city, availableServices }: { city: City; availableServices: readonly ServiceName[] }) {
  const location = cities.find((item) => item.name === city)?.inCity;

  return (
    <section id="services" className="px-4 md:px-8 lg:px-12 py-12 md:py-16 scroll-mt-4">
      <p className="text-sm font-medium text-black/50 mb-3">Услуги</p>
      <h2 className="heading text-black mb-8">Наши услуги {location}</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.filter((service) => availableServices.includes(service.name)).map((service) => (
          <article key={service.name} className="flex flex-col overflow-hidden rounded-2xl bg-[#303236] text-white">
            <div className="p-2 pb-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-6">
              <h3 className="text-xl font-normal sm:text-2xl">{service.name}</h3>
              <p className="mt-3 text-white/70">{service.description}</p>
              <div className="mt-auto pt-5">
                {service.name === "Трезвый водитель" && (
                  <a href={`${cities.find((item) => item.name === city)?.path}trezvyj-voditel`} className="mb-4 block font-medium text-white underline underline-offset-4 hover:text-accent">
                    Подробнее об услуге
                  </a>
                )}
                <a href="tel:+79203669096" className="site-button w-full gap-2 bg-white text-black hover:bg-accent hover:text-white sm:w-auto">
                  <HeadsetIcon />
                  Уточнить по телефону <span className="sr-only">— {service.name}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

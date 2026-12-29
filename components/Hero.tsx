"use client";

import Image from "next/image";
import HeadsetIcon from "./HeadsetIcon";
import { cities, type City } from "./CitySelector";

export default function Hero({ city }: { city: City }) {
  const location = cities.find((item) => item.name === city)?.inCity;

  return (
    <section className="relative min-h-[540px] md:min-h-[560px] bg-[#131313] w-full rounded-b-2xl overflow-hidden">
      <Image src="/images/hero-5.webp" alt="" fill priority quality={90} className="object-cover object-center grayscale" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex min-h-[540px] md:min-h-[560px] flex-col justify-end px-4 md:px-8 lg:px-12 pt-28 pb-10 md:pb-14">
        <h1 className="title-hero text-white">
          Услуги водителей<br />
          <span className="text-accent">{location}</span>
        </h1>
        <p className="hero-subscription mt-5 max-w-2xl text-white font-light leading-relaxed">
          Помогаем быть вовремя в нужном месте. Выберите услугу и свяжитесь с нами, чтобы обсудить детали.
        </p>
        <a href="#services" className="site-button mt-7 bg-accent text-black hover:bg-black hover:text-white md:self-start">Выбрать услугу</a>
        <a href="tel:+79203669096" className="site-button mt-3 gap-2 border border-white text-white hover:bg-white hover:text-black md:hidden">
          <HeadsetIcon />
          Позвонить
        </a>
      </div>
    </section>
  );
}

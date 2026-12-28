"use client";

import { Suspense, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cities, type City } from "@/lib/cities";
import PopupController from "@/components/PopupController";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Media from "@/components/Media";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import Advantage from "@/components/Advantage";
import Price from "@/components/Price";
import OrderPopup from "@/components/OrderPopup";
import ContactPopup from "@/components/ContactPopup";
import Services from "@/components/Services";

export default function CityHome({ city }: { city: City }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const router = useRouter();

  function changeCity(nextCity: City) {
    const destination = cities.find((item) => item.name === nextCity);
    if (destination) router.push(destination.path);
  }

  return (
    <>
      <Suspense fallback={null}>
        <PopupController openOrder={() => setOrderOpen(true)} openContact={() => setContactOpen(true)} />
      </Suspense>
      <Header onOpenOrder={() => setOrderOpen(true)} city={city} onCityChange={changeCity} />
      <Hero city={city} />
      <Services city={city} />
      <Media />
      {city === "Владимир" && <Price onOpenOrder={() => setOrderOpen(true)} />}
      <Advantage />
      <Reviews />
      <div className="px-4 pb-12 md:px-8 lg:px-12">
        <Link href="/blog/chto-takoe-trezvyj-voditel" className="inline-block underline underline-offset-4">
          Что такое услуга «Трезвый водитель» и как она работает →
        </Link>
      </div>
      <Footer city={city} onCityChange={changeCity} />
      <OrderPopup open={orderOpen} onClose={() => setOrderOpen(false)} />
      <ContactPopup open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}

"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { type City } from "@/lib/cities";
import PopupController from "@/components/PopupController";
import Hero from "@/components/Hero";
import Media from "@/components/Media";
import Reviews from "@/components/Reviews";
import Advantage from "@/components/Advantage";
import Price from "@/components/Price";
import OrderPopup from "@/components/OrderPopup";
import ContactPopup from "@/components/ContactPopup";
import Services from "@/components/Services";

export default function CityHome({ city }: { city: City }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  return (
    <>
      <Suspense fallback={null}>
        <PopupController openOrder={() => setOrderOpen(true)} openContact={() => setContactOpen(true)} />
      </Suspense>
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
      <OrderPopup open={orderOpen} onClose={() => setOrderOpen(false)} />
      <ContactPopup open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}

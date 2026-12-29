"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/icons/logo.png";
import OrderPopup from "./OrderPopup";
import CallButton from "./CallButton";
import CitySelector, { type City } from "./CitySelector";

interface HeaderProps {
  onOpenOrder?: () => void;
  city?: City;
  onCityChange?: (city: City) => void;
  homePath?: string;
}

export default function Header({ onOpenOrder, city, onCityChange, homePath = "/" }: HeaderProps) {
  const [orderOpen, setOrderOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className="fixed top-2 left-0 z-50 w-full px-2 md:px-4 lg:px-8">
        <nav className={`flex h-20 items-center gap-2 rounded-2xl px-2 md:h-auto md:py-2 transition-colors duration-300 ${scrolled ? "bg-[#1b1d20]" : "bg-[#242629]"}`}>
          <Link href={homePath} className="flex min-w-0 items-center gap-2">
              <Image
                src={Logo}
                alt=""
                width={56}
                height={56}
                priority
                className="shrink-0"
              />
              <span className="text-sm font-medium uppercase leading-tight text-white">Мой водитель 33</span>
          </Link>

          {/* СКРЫТАЯ кнопка */}
          <div className="hidden ml-auto">
            <button
              onClick={() => onOpenOrder?.()}
              className="
                site-button
                bg-accent
                text-black
                hover:bg-black
                hover:text-white
                transition
              "
            >
              Вызвать водителя
            </button>
          </div>

          {city && onCityChange && (
            <div className="ml-auto">
              <CitySelector id="header-city" city={city} onChange={onCityChange} />
            </div>
          )}
          <div className={`hidden md:block ${city && onCityChange ? "" : "ml-auto"}`}>
            <CallButton variant="header" />
          </div>

        </nav>
      </header>

      <OrderPopup
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
      />
    </>
  );
}

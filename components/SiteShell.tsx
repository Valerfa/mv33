"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cities, type City } from "@/lib/cities";

const storageKey = "mv33-city";
const cityChangeEvent = "mv33-city-change";

function readCity(): City {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return cities.find((item) => item.name === saved)?.name ?? "Владимир";
  } catch {
    return "Владимир";
  }
}

function saveCity(city: City) {
  try {
    window.localStorage.setItem(storageKey, city);
  } catch {
    // The page still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(cityChangeEvent));
}

function subscribe(callback: () => void) {
  window.addEventListener(cityChangeEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(cityChangeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const savedCity = useSyncExternalStore(subscribe, readCity, () => "Владимир" as City);
  const cityPage = cities.find((item) => item.path === pathname);
  const city = cityPage?.name ?? savedCity;

  useEffect(() => {
    if (cityPage) saveCity(cityPage.name);
  }, [cityPage]);

  function changeCity(nextCity: City) {
    saveCity(nextCity);
    if (cityPage) {
      const destination = cities.find((item) => item.name === nextCity);
      if (destination) router.push(destination.path);
    }
  }

  return (
    <>
      <Header city={city} onCityChange={changeCity} homePath={cities.find((item) => item.name === city)?.path} />
      <div className={cityPage ? undefined : "pt-32 md:pt-28"}>{children}</div>
      <Footer city={city} regionalPage={Boolean(cityPage)} />
    </>
  );
}

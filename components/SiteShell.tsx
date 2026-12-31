"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cities, type City } from "@/lib/cities";

export default function SiteShell({ children, city }: { children: React.ReactNode; city: City }) {
  const pathname = usePathname();
  const isService = pathname.endsWith("/trezvyj-voditel");
  const isRegionalHome = pathname === "/" || cities.some((item) => pathname === `/${item.slug}`);

  function changeCity(nextCity: City) {
    const destination = cities.find((item) => item.name === nextCity);
    if (destination) window.location.assign(destination.path + (isService ? "trezvyj-voditel" : ""));
  }

  return (
    <>
      <Header city={city} onCityChange={changeCity} homePath={cities.find((item) => item.name === city)?.path} />
      <div className={isRegionalHome ? undefined : "pt-32 md:pt-28"}>{children}</div>
      <Footer city={city} regionalPage={isRegionalHome} />
    </>
  );
}

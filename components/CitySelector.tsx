"use client";

import { cities, type City } from "@/lib/cities";
import { useEffect, useRef, useState } from "react";
export { cities, type City } from "@/lib/cities";

export default function CitySelector({
  city,
  onChange,
  id,
}: {
  city: City;
  onChange: (city: City) => void;
  id: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative text-white">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Выбрать город, сейчас ${city}`}
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex h-14 items-center gap-1 rounded-xl pr-2 text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />
          </svg>
        </span>
        <span>{city}</span>
      </button>
      {open && (
        <div id={`${id}-list`} className="absolute right-0 top-full z-50 mt-2 min-w-[180px] rounded-2xl bg-white p-2 text-black shadow-xl">
          <p className="px-3 py-2 text-sm text-black/60">Выберите город</p>
          {cities.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-current={item.name === city ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                onChange(item.name);
              }}
              className="block w-full rounded-xl px-3 py-3 text-left text-base hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {item.name}{item.name === city && <span aria-hidden="true"> ✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

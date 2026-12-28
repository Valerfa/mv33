"use client";

import { cities, type City } from "@/lib/cities";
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
  return (
    <div className="flex items-center gap-2 text-sm text-white">
      <label htmlFor={id} className="whitespace-nowrap">Город:</label>
      <div className="relative">
        <select
          id={id}
          value={city}
          onChange={(event) => onChange(event.target.value as City)}
          className="max-w-[140px] appearance-none rounded-lg border border-white/40 bg-[#151719] py-2 pl-2 pr-8 text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          {cities.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
        </select>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

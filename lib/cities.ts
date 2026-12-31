export const cities = [
  { name: "Владимир", inCity: "во Владимире", host: "mv33.ru", path: "https://mv33.ru/", slug: "vladimir" },
  { name: "Москва", inCity: "в Москве", host: "moskva.mv33.ru", path: "https://moskva.mv33.ru/", slug: "moskva" },
  { name: "Иваново", inCity: "в Иваново", host: "ivanovo.mv33.ru", path: "https://ivanovo.mv33.ru/", slug: "ivanovo" },
  { name: "Суздаль", inCity: "в Суздале", host: "suzdal.mv33.ru", path: "https://suzdal.mv33.ru/", slug: "suzdal" },
] as const;

export type City = (typeof cities)[number]["name"];
export type Region = (typeof cities)[number];

export function cityByHost(host: string | null): Region {
  const hostname = host?.toLowerCase().split(":")[0];
  return cities.find((item) => item.host === hostname) ?? cities[0];
}

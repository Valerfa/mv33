export const cities = [
  { name: "Владимир", inCity: "во Владимире", path: "/" },
  { name: "Москва", inCity: "в Москве", path: "/moskva" },
  { name: "Иваново", inCity: "в Иваново", path: "/ivanovo" },
  { name: "Суздаль", inCity: "в Суздале", path: "/suzdal" },
] as const;

export type City = (typeof cities)[number]["name"];

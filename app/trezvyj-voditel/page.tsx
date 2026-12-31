import SoberDriverPage, { soberDriverMetadata } from "@/components/SoberDriverPage";
import { cities } from "@/lib/cities";

export const metadata = soberDriverMetadata(cities[0]);

export default function VladimirSoberDriverPage() {
  return <SoberDriverPage region={cities[0]} />;
}

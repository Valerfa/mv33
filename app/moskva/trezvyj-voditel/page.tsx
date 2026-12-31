import SoberDriverPage, { soberDriverMetadata } from "@/components/SoberDriverPage";
import { cities } from "@/lib/cities";

export const metadata = soberDriverMetadata(cities[1]);

export default function MoscowSoberDriverPage() {
  return <SoberDriverPage region={cities[1]} />;
}

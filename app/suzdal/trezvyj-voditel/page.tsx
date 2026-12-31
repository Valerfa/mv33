import SoberDriverPage, { soberDriverMetadata } from "@/components/SoberDriverPage";
import { cities } from "@/lib/cities";

export const metadata = soberDriverMetadata(cities[3]);

export default function SuzdalSoberDriverPage() {
  return <SoberDriverPage region={cities[3]} />;
}

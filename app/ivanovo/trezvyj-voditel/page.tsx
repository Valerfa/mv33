import SoberDriverPage, { soberDriverMetadata } from "@/components/SoberDriverPage";
import { cities } from "@/lib/cities";

export const metadata = soberDriverMetadata(cities[2]);

export default function IvanovoSoberDriverPage() {
  return <SoberDriverPage region={cities[2]} />;
}

import ComboOccassions from "@/components/ComboOccassions/ComboOccassions";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/combooccassions",
  false,
);
export default function Page() {
  return <ComboOccassions />;
}

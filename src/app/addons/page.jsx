import AddOns from "@/components/AddOns/AddOns";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/addons",
  false,
);
export default function Page() {
  return <AddOns />;
}

import Checkout from "@/components/Checkout/Checkout";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/checkout",
  false,
);
export default function Page() {
  return <Checkout />;
}

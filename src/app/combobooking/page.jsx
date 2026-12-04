import ComboBooking from "@/components/ComboBooking/ComboBooking";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/combobooking",
  false,
);
export default function Page() {
  return <ComboBooking />;
}

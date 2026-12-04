import PaymentFail from "@/components/PaymentFail/PaymentFail";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/payment-fail",
  false,
);
export default function Page() {
  return <PaymentFail />;
}

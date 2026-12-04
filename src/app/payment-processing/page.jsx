import PaymentProcessing from "@/components/PaymentProcessing/PaymentProcessing";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/payment-processing",
  false,
);
export default function Page() {
  return <PaymentProcessing />;
}

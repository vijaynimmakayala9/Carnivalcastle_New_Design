import ComboPlans from "@/components/ComboPlans/ComboPlans";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/comboplans",
  false,
);
export default function Page() {
  return <ComboPlans />;
}

import ComboForm from "@/components/ComboForm/ComboForm";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking demonstration",
  "Frontend-only Carnival Castle booking preview.",
  "/comboform",
  false,
);
export default function Page() {
  return <ComboForm />;
}

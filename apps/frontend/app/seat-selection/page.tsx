import { Shell } from "@/components/shell";
import { SeatSelection } from "@/components/seat-selection";

export default function SeatSelectionPage() {
  return (
    <Shell>
      <SeatSelection flightId="flt-101" />
    </Shell>
  );
}

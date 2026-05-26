import Link from "next/link";
import { Shell } from "@/components/shell";
import { SeatSelection } from "@/components/seat-selection";

export default async function FlightDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <Link href="/results" className="text-sm font-black text-teal-700">Back to results</Link>
      </div>
      <SeatSelection flightId={id} />
    </Shell>
  );
}

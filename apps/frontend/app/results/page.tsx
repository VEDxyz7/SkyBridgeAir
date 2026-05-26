import { Suspense } from "react";
import { Shell } from "@/components/shell";
import { FlightResults } from "@/components/flight-results";

export default function ResultsPage() {
  return (
    <Shell>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 font-black">Loading fares...</div>}>
        <FlightResults />
      </Suspense>
    </Shell>
  );
}

import { Shell } from "@/components/shell";
import { FlightSearch } from "@/components/flight-search";

export default function SearchPage() {
  return (
    <Shell>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold text-teal-700 dark:text-teal-200">Search flights</p>
          <h1 className="mb-20 max-w-3xl text-4xl font-black tracking-tight dark:text-white md:text-5xl">Build your trip with flexible dates, cabins, and routes.</h1>
        </div>
      </section>
      <FlightSearch />
    </Shell>
  );
}

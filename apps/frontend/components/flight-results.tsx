"use client";

import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, Clock, Heart, Plane, SlidersHorizontal, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchFlights } from "@/lib/api";
import { useBookingStore } from "@/store/booking-store";
import { EmptyState, SkeletonCard } from "@/components/motion-section";

export function FlightResults() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const { data, isLoading } = useQuery({ queryKey: ["flights", params.toString()], queryFn: () => searchFlights(params) });
  const setFlight = useBookingStore((state) => state.setFlight);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[280px_1fr]">
      <aside className="glass h-fit rounded-lg p-5 lg:sticky lg:top-36">
        <div className="mb-5 flex items-center gap-2 font-black dark:text-white"><SlidersHorizontal size={18} /> Filters</div>
        {["Nonstop", "Refundable", "Morning departure", "Business class", "Price dropped"].map((item) => (
          <label key={item} className="mb-3 flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white/80 dark:text-slate-200 dark:hover:bg-slate-900/70">
            <span>{item}</span>
            <input type="checkbox" className="h-4 w-4 accent-teal-700" />
          </label>
        ))}
        <div className="mt-5 rounded-lg bg-gradient-to-br from-slate-950 to-teal-950 p-4 text-white">
          <p className="flex items-center gap-2 text-sm font-bold text-teal-200"><TrendingDown size={16} /> Fare prediction</p>
          <p className="mt-2 text-2xl font-black">Book soon</p>
          <p className="mt-1 text-sm text-slate-300">Demand and seat occupancy are pushing fares upward.</p>
        </div>
      </aside>
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-teal-700 dark:text-teal-200">Live fares</p>
            <h1 className="text-3xl font-black tracking-tight dark:text-white md:text-4xl">Best flight matches</h1>
            <p className="text-slate-600 dark:text-slate-300">{data?.total ?? 0} live fares with real-time seat inventory</p>
          </div>
          <select className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <option>Sort by best</option>
            <option>Cheapest</option>
            <option>Fastest</option>
          </select>
        </div>
        <div className="space-y-4">
          {isLoading && Array.from({ length: 3 }, (_, index) => <SkeletonCard key={index} />)}
          {!isLoading && data?.results.length === 0 && <EmptyState title="No flights found" body="Try a different route, cabin, or fare filter to discover more options." />}
          {data?.results.map((flight, index) => (
            <motion.article
              key={flight.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="card-lift premium-card rounded-lg p-4 dark:text-white md:p-5"
            >
              <div className="grid gap-5 lg:grid-cols-[1fr_210px]">
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black text-white shadow-lg" style={{ backgroundColor: flight.airline.brandColor }}>
                      <Plane size={18} />
                    </span>
                    <div>
                      <p className="font-black">{flight.airline.name} <span className="text-slate-400">{flight.flightNo}</span></p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{flight.aircraft} · {flight.cabinClass}</p>
                    </div>
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-300/15 dark:text-teal-200">{flight.priceSignal}</span>
                    {flight.refundable && <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-300/15 dark:text-emerald-200"><BadgeCheck size={14} /> Refundable</span>}
                  </div>
                  <div className="grid grid-cols-[1fr] items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                    <TimeBlock code={flight.origin.code} city={flight.origin.city} date={flight.departureTime} />
                    <div className="text-center text-slate-500 dark:text-slate-400">
                      <div className="relative mx-auto h-6 min-w-44">
                        <span className="route-line absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full" />
                        <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-teal-700 bg-white" />
                        {flight.stops > 0 && <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-500 ring-4 ring-white dark:ring-slate-900" />}
                        <span className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-amber-500 bg-white" />
                      </div>
                      <p className="mt-2 flex items-center justify-center gap-1 text-xs font-bold"><Clock size={14} /> {Math.floor(flight.durationMinutes / 60)}h {flight.durationMinutes % 60}m · {flight.stops ? `${flight.stops} stop via ${flight.layovers.join(", ")}` : "Nonstop"}</p>
                    </div>
                    <TimeBlock code={flight.destination.code} city={flight.destination.city} date={flight.arrivalTime} align="right" />
                  </div>
                </div>
                <div className="flex flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0 dark:border-slate-800">
                  <button aria-label="Save flight" className="button-lift rounded-full border border-slate-200 bg-white p-2 text-slate-600 hover:text-red-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><Heart size={18} /></button>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{flight.seatsAvailable} seats left</p>
                    <p className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">₹{flight.currentPrice.toLocaleString("en-IN")}</p>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">per traveler, incl. taxes</p>
                    <Link href={`/flights/${flight.id}`} onClick={() => setFlight(flight)} className="button-lift mt-3 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white dark:bg-white dark:text-slate-950">Select flight</Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

function TimeBlock({ code, city, date, align = "left" }: { code: string; city: string; date: string; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "text-left sm:text-right" : ""}>
      <p className="text-2xl font-black tracking-tight">{new Date(date).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</p>
      <p className="font-bold text-slate-900 dark:text-slate-100">{code}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">{city}</p>
    </div>
  );
}

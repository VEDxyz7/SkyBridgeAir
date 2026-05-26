"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, CalendarDays, MapPin, Search, Sparkles, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CabinClass, TripType } from "@skybridge/types";

const airports = ["DEL", "BOM", "BLR", "DXB", "LHR", "SIN", "JFK"];
const tripTypes: TripType[] = ["one-way", "round-trip", "multi-city"];
const cabins: CabinClass[] = ["Economy", "Premium Economy", "Business", "First"];

export function FlightSearch() {
  const router = useRouter();
  const [tripType, setTripType] = useState<TripType>("round-trip");
  const [origin, setOrigin] = useState("DEL");
  const [destination, setDestination] = useState("DXB");
  const [cabinClass, setCabinClass] = useState<CabinClass>("Economy");
  const [passengers, setPassengers] = useState(1);

  function submit() {
    const params = new URLSearchParams({ origin, destination, cabinClass, passengers: String(passengers), tripType });
    router.push(`/results?${params.toString()}`);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass sticky top-[72px] z-30 mx-auto -mt-20 max-w-6xl rounded-lg p-3 md:p-4"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {tripTypes.map((item) => (
          <button key={item} onClick={() => setTripType(item)} className={`button-lift rounded-full px-4 py-2 text-sm font-bold capitalize ${tripType === item ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-white/80 text-slate-700 hover:bg-white dark:bg-slate-900/80 dark:text-slate-200"}`}>
            {item.replace("-", " ")}
          </button>
        ))}
        <button className="button-lift ml-auto flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800 dark:bg-amber-300/15 dark:text-amber-200">
          <Sparkles size={16} /> Explore Everywhere
        </button>
      </div>
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_1fr_1fr_auto]">
        <Field icon={<MapPin size={18} />} label="From">
          <select value={origin} onChange={(event) => setOrigin(event.target.value)} className="w-full bg-transparent text-xl font-black outline-none">
            {airports.map((airport) => <option key={airport}>{airport}</option>)}
          </select>
        </Field>
        <button
          aria-label="Swap origin and destination"
          onClick={() => {
            setOrigin(destination);
            setDestination(origin);
          }}
          className="button-lift flex min-h-16 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-slate-600 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeftRight size={18} />
        </button>
        <Field icon={<MapPin size={18} />} label="To">
          <select value={destination} onChange={(event) => setDestination(event.target.value)} className="w-full bg-transparent text-xl font-black outline-none">
            {airports.map((airport) => <option key={airport}>{airport}</option>)}
          </select>
        </Field>
        <Field icon={<CalendarDays size={18} />} label="Depart">
          <input type="date" defaultValue="2026-06-14" className="w-full bg-transparent text-lg font-black outline-none" />
        </Field>
        <Field icon={<UsersRound size={18} />} label="Travelers">
          <div className="flex gap-2">
            <input min={1} max={8} type="number" value={passengers} onChange={(event) => setPassengers(Number(event.target.value))} className="w-14 bg-transparent text-lg font-black outline-none" />
            <select value={cabinClass} onChange={(event) => setCabinClass(event.target.value as CabinClass)} className="w-full bg-transparent text-sm font-bold outline-none">
              {cabins.map((cabin) => <option key={cabin}>{cabin}</option>)}
            </select>
          </div>
        </Field>
        <button onClick={submit} className="button-lift flex min-h-16 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-teal-700 to-sky-700 px-6 font-black text-white shadow-premium">
          <Search size={20} /> Search
        </button>
      </div>
    </motion.section>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="group rounded-lg border border-slate-200 bg-white/92 p-4 transition hover:border-teal-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/90 dark:hover:border-teal-500">
      <span className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-500 group-hover:text-teal-700 dark:text-slate-400 dark:group-hover:text-teal-200">{icon}{label}</span>
      {children}
    </label>
  );
}

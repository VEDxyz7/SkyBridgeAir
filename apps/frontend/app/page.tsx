import Link from "next/link";
import { BarChart3, BellRing, Compass, PlaneTakeoff, ShieldCheck, TicketCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Shell } from "@/components/shell";
import { FlightSearch } from "@/components/flight-search";
import { MotionSection } from "@/components/motion-section";

const proof: Array<[string, string, LucideIcon]> = [
  ["Live seats", "Socket.IO locks prevent double booking", TicketCheck],
  ["Dynamic pricing", "Occupancy and demand-driven fares", BarChart3],
  ["Price alerts", "Watch routes and simulated fare drops", BellRing],
  ["Admin ops", "Delays, revenue, and load factor controls", ShieldCheck]
];

export default function HomePage() {
  return (
    <Shell>
      <section className="hero-sky min-h-[560px] px-4 pb-28 pt-20 text-white">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1fr_360px]">
          <div className="max-w-3xl pt-4">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/16 px-4 py-2 text-sm font-black backdrop-blur-md">
              <PlaneTakeoff size={18} /> Portfolio-grade travel platform
            </p>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">Find flights that feel effortless.</h1>
            <p className="mt-5 max-w-2xl text-lg font-medium text-white/88 md:text-2xl">
              Premium flight discovery, live seat locks, price signals, and airline-grade booking flows in one calm travel workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-black">
              {["Flexible dates", "Live fares", "No booking surprises"].map((item) => (
                <span key={item} className="rounded-full bg-white/14 px-4 py-2 backdrop-blur-md">{item}</span>
              ))}
            </div>
          </div>
          <div className="hidden rounded-lg border border-white/24 bg-white/14 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl lg:block">
            <p className="text-sm font-black text-teal-100">Trending now</p>
            <div className="mt-4 space-y-3">
              {["Delhi to Dubai from ₹19,800", "Mumbai to Singapore from ₹28,900", "London business fares moving fast"].map((item) => (
                <div key={item} className="rounded-lg bg-white/14 p-4 text-sm font-bold">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FlightSearch />
      <MotionSection className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-4">
        {proof.map(([title, body, Icon]) => (
          <Link key={title} href="/results" className="card-lift premium-card rounded-lg p-5 dark:text-white">
            <Icon className="mb-4 text-teal-700" size={24} />
            <h2 className="font-black">{title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{body}</p>
          </Link>
        ))}
      </MotionSection>
      <section className="mx-auto mb-10 max-w-7xl px-4">
        <div className="overflow-hidden rounded-lg bg-slate-950 p-8 text-white shadow-premium">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="flex items-center gap-2 font-bold text-teal-200"><Compass size={18} /> Explore Everywhere</p>
              <h2 className="mt-2 text-3xl font-black">Cheapest-month discovery, trending routes, and watchlists are ready.</h2>
            </div>
            <Link href="/search" className="button-lift rounded-full bg-white px-6 py-3 font-black text-slate-950">Start planning</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}

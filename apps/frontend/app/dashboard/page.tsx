import { BarChart3, Download, Plane, RefreshCcw, TrendingUp, WalletCards, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Shell } from "@/components/shell";
import { MotionSection } from "@/components/motion-section";

const trips = [
  ["SB204", "Delhi to Dubai", "Confirmed", "₹22,914"],
  ["NV118", "Mumbai to Singapore", "Saved", "₹31,211"]
];

const stats: Array<[string, string, LucideIcon]> = [
  ["Upcoming trips", "2", Plane],
  ["Price alerts", "6", TrendingUp],
  ["Loyalty value", "₹8,420", WalletCards]
];

export default function DashboardPage() {
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <p className="font-bold text-teal-700 dark:text-teal-200">Traveler dashboard</p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight dark:text-white md:text-5xl">Trips, tickets, alerts, and loyalty.</h1>
        <MotionSection className="mt-8 grid gap-4 md:grid-cols-3">
          {stats.map(([label, value, Icon]) => (
            <div key={label} className="card-lift premium-card rounded-lg p-5 dark:text-white">
              <Icon className="text-teal-700 dark:text-teal-200" size={22} />
              <p className="mt-4 text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-3xl font-black">{value}</p>
            </div>
          ))}
        </MotionSection>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
          <section className="space-y-4">
            {trips.map(([flight, route, status, price]) => (
              <article key={flight} className="card-lift premium-card rounded-lg p-5 dark:text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-300/15 dark:text-teal-200"><Plane size={22} /></span>
                    <div>
                      <p className="font-black">{flight} · {route}</p>
                      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{status}</p>
                    </div>
                  </div>
                  <p className="text-2xl font-black">{price}</p>
                  <div className="flex gap-2">
                    <button aria-label="Download ticket" className="button-lift rounded-full border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900"><Download size={18} /></button>
                    <button aria-label="Rebook" className="button-lift rounded-full border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900"><RefreshCcw size={18} /></button>
                    <button aria-label="Cancel" className="button-lift rounded-full border border-slate-200 bg-white p-2 text-red-600 dark:border-slate-700 dark:bg-slate-900"><XCircle size={18} /></button>
                  </div>
                </div>
              </article>
            ))}
          </section>
          <aside className="glass h-fit rounded-lg p-5">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Loyalty points</p>
            <p className="text-4xl font-black dark:text-white">18,400</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Explorer tier with lounge coupons unlocked after 25,000 points.</p>
            <div className="mt-6 rounded-lg bg-white/78 p-4 dark:bg-slate-900/70">
              <div className="mb-4 flex items-center gap-2 font-black dark:text-white"><BarChart3 size={18} /> Spend trend</div>
              <div className="flex h-28 items-end gap-2">
                {[42, 68, 51, 82, 64, 90, 74].map((height, index) => (
                  <span key={index} className="flex-1 rounded-t bg-gradient-to-t from-teal-700 to-sky-400" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </Shell>
  );
}

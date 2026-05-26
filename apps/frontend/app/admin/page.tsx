import { Activity, BadgeIndianRupee, Gauge, Plane, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Shell } from "@/components/shell";

const metrics: Array<[string, string, LucideIcon]> = [
  ["Revenue", "₹18.4L", BadgeIndianRupee],
  ["Occupancy", "76%", Gauge],
  ["Bookings", "1,284", Users],
  ["On-time", "92%", Activity]
];

export default function AdminPage() {
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <p className="font-bold text-teal-700 dark:text-teal-200">Admin operations</p>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight dark:text-white md:text-5xl">Flights, pricing, aircraft, and booking control tower.</h1>
        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {metrics.map(([label, value, Icon]) => (
            <div key={label} className="card-lift premium-card rounded-lg p-5 dark:text-white">
              <Icon className="text-teal-700 dark:text-teal-200" size={24} />
              <p className="mt-4 text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-3xl font-black">{value}</p>
            </div>
          ))}
        </section>
        <section className="premium-card mt-6 rounded-lg p-5 dark:text-white">
          <div className="mb-4 flex items-center gap-2 font-black"><Plane size={20} /> Flight management</div>
          {["SB204 DEL-DXB Scheduled", "QA302 DEL-LHR Delayed simulation available", "NV118 BOM-SIN Flash sale active"].map((item) => (
            <div key={item} className="flex items-center justify-between border-t border-slate-100 py-4">
              <span className="font-bold">{item}</span>
              <div className="flex gap-2">
                <button className="button-lift rounded-full bg-slate-100 px-4 py-2 text-sm font-black dark:bg-slate-800">Edit</button>
                <button className="button-lift rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-amber-800 dark:bg-amber-300/15 dark:text-amber-200">Delay</button>
                <button className="button-lift rounded-full bg-red-50 px-4 py-2 text-sm font-black text-red-700 dark:bg-red-300/15 dark:text-red-200">Cancel</button>
              </div>
            </div>
          ))}
        </section>
      </main>
    </Shell>
  );
}

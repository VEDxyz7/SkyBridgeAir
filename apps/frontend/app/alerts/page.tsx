import { BellRing, TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Shell } from "@/components/shell";

export default function AlertsPage() {
  const alerts: Array<[string, string, string, LucideIcon]> = [
    ["DEL-DXB", "Price dropped", "₹19,800", TrendingDown],
    ["DEL-LHR", "Price likely to rise", "₹48,900", TrendingUp],
    ["BOM-SIN", "Cheapest this week", "₹28,900", BellRing]
  ];

  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <p className="font-bold text-teal-700">Price alerts</p>
        <h1 className="text-4xl font-black">Watch routes and catch fare movement.</h1>
        <div className="mt-8 space-y-4">
          {alerts.map(([route, signal, price, Icon]) => (
            <article key={route} className="flex items-center justify-between rounded-lg bg-white p-5 shadow-premium">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700"><Icon size={22} /></span>
                <div><p className="font-black">{route}</p><p className="text-sm font-bold text-slate-500">{signal}</p></div>
              </div>
              <p className="text-2xl font-black">{price}</p>
            </article>
          ))}
        </div>
      </main>
    </Shell>
  );
}

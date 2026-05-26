import Link from "next/link";
import { Plane, ShieldCheck, UserRound } from "lucide-react";

const nav = [
  ["Search", "/search"],
  ["Results", "/results"],
  ["Trips", "/dashboard"],
  ["Alerts", "/alerts"],
  ["Admin", "/admin"]
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/78 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/76">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-3 text-lg font-black tracking-tight text-ink transition hover:text-teal-700 dark:text-white dark:hover:text-teal-200">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-sky-600 text-white shadow-lg shadow-teal-900/15">
              <Plane size={20} />
            </span>
            SkyBridge Air
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-900 hover:text-white dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-950">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/auth" aria-label="Account" className="button-lift rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <UserRound size={18} />
            </Link>
            <Link href="/admin" aria-label="Admin" className="button-lift rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <ShieldCheck size={18} />
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

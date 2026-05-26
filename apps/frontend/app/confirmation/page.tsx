import { QrCode, TicketCheck } from "lucide-react";
import Link from "next/link";
import { Shell } from "@/components/shell";

export default function ConfirmationPage() {
  const pnr = `SB${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  return (
    <Shell>
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="rounded-lg bg-white p-8 text-center shadow-premium">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <TicketCheck size={32} />
          </div>
          <h1 className="mt-5 text-4xl font-black">Booking confirmed</h1>
          <p className="mt-2 text-slate-600">Your PNR is <span className="font-black text-ink">{pnr}</span>. A mock PDF ticket and boarding pass are ready in your dashboard.</p>
          <div className="mx-auto mt-6 flex h-44 w-44 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
            <QrCode size={110} />
          </div>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/dashboard" className="rounded-full bg-ink px-6 py-3 font-black text-white">View trip</Link>
            <Link href="/results" className="rounded-full border border-slate-200 bg-white px-6 py-3 font-black">Book another</Link>
          </div>
        </div>
      </main>
    </Shell>
  );
}

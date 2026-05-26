import { LockKeyhole, UserPlus } from "lucide-react";
import { Shell } from "@/components/shell";

export default function AuthPage() {
  return (
    <Shell>
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-2">
        <section className="rounded-lg bg-white p-6 shadow-premium">
          <LockKeyhole className="text-teal-700" />
          <h1 className="mt-4 text-3xl font-black">Login</h1>
          <input className="mt-5 w-full rounded-lg border border-slate-200 p-3 font-bold" defaultValue="demo@skybridge.dev" />
          <input className="mt-3 w-full rounded-lg border border-slate-200 p-3 font-bold" defaultValue="Demo@1234" type="password" />
          <button className="mt-5 rounded-full bg-ink px-6 py-3 font-black text-white">Use demo account</button>
        </section>
        <section className="rounded-lg bg-white p-6 shadow-premium">
          <UserPlus className="text-teal-700" />
          <h2 className="mt-4 text-3xl font-black">Signup</h2>
          <input className="mt-5 w-full rounded-lg border border-slate-200 p-3 font-bold" placeholder="Name" />
          <input className="mt-3 w-full rounded-lg border border-slate-200 p-3 font-bold" placeholder="Email" />
          <input className="mt-3 w-full rounded-lg border border-slate-200 p-3 font-bold" placeholder="Password" type="password" />
          <button className="mt-5 rounded-full bg-reef px-6 py-3 font-black text-white">Create account</button>
        </section>
      </main>
    </Shell>
  );
}

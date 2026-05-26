"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, FileCheck2, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { api } from "@/lib/api";
import { useBookingStore } from "@/store/booking-store";

const passengerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(6),
  documentNumber: z.string().min(4)
});

type PassengerForm = z.infer<typeof passengerSchema>;

export function Checkout() {
  const router = useRouter();
  const flight = useBookingStore((state) => state.selectedFlight);
  const selectedSeats = useBookingStore((state) => state.selectedSeats);
  const token = useBookingStore((state) => state.token);
  const setToken = useBookingStore((state) => state.setToken);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PassengerForm>({
    resolver: zodResolver(passengerSchema),
    defaultValues: { firstName: "Ved", lastName: "Parikh", email: "demo@skybridge.dev", phone: "+91 98765 43210", documentNumber: "P1234567" }
  });

  async function ensureToken() {
    if (token) return token;
    const auth = await api<{ accessToken: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "demo@skybridge.dev", password: "Demo@1234" })
    });
    setToken(auth.accessToken);
    return auth.accessToken;
  }

  async function submit(values: PassengerForm) {
    if (!flight || selectedSeats.length === 0) {
      toast.error("Select a flight and at least one seat first.");
      return;
    }
    const accessToken = await ensureToken();
    const response = await api<{ booking: { id: string } }>("/api/bookings", {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ flightId: flight.id, seatIds: selectedSeats.map((seat) => seat.id), passengers: [values] })
    });
    toast.success("Payment captured and ticket generated.");
    router.push(`/confirmation?id=${response.booking.id}`);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1fr_360px]">
      <form onSubmit={handleSubmit(submit)} className="rounded-lg bg-white p-6 shadow-premium">
        <p className="font-bold text-teal-700">Secure checkout</p>
        <h1 className="text-3xl font-black">Passenger and payment</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label="First name" error={errors.firstName?.message} {...register("firstName")} />
          <Input label="Last name" error={errors.lastName?.message} {...register("lastName")} />
          <Input label="Email" error={errors.email?.message} {...register("email")} />
          <Input label="Phone" error={errors.phone?.message} {...register("phone")} />
          <Input label="Passport or ID" error={errors.documentNumber?.message} {...register("documentNumber")} />
        </div>
        <div className="mt-6 rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center gap-2 font-black"><CreditCard size={18} /> Mock payment</div>
          <div className="grid gap-3 md:grid-cols-3">
            <input className="rounded-lg border border-slate-200 p-3 font-bold" value="4242 4242 4242 4242" readOnly />
            <input className="rounded-lg border border-slate-200 p-3 font-bold" value="12/30" readOnly />
            <input className="rounded-lg border border-slate-200 p-3 font-bold" value="123" readOnly />
          </div>
        </div>
        <button disabled={isSubmitting} className="mt-6 flex items-center gap-2 rounded-full bg-reef px-6 py-3 font-black text-white disabled:opacity-60">
          <LockKeyhole size={18} /> Pay and generate ticket
        </button>
      </form>
      <aside className="glass h-fit rounded-lg p-5">
        <div className="mb-4 flex items-center gap-2 font-black"><FileCheck2 size={18} /> Fare summary</div>
        <p className="text-sm font-bold text-slate-500">{flight?.origin.code ?? "DEL"} to {flight?.destination.code ?? "DXB"}</p>
        <p className="text-2xl font-black">{flight?.flightNo ?? "SB204"}</p>
        <div className="mt-4 space-y-2">
          {selectedSeats.map((seat) => (
            <div key={seat.id} className="flex justify-between rounded-lg bg-white p-3 text-sm font-bold"><span>Seat {seat.label}</span><span>₹{seat.price.toLocaleString("en-IN")}</span></div>
          ))}
        </div>
        <div className="mt-5 flex justify-between border-t border-white/70 pt-4 text-xl font-black">
          <span>Total</span>
          <span>₹{selectedSeats.reduce((sum, seat) => sum + seat.price, 0).toLocaleString("en-IN")}</span>
        </div>
      </aside>
    </div>
  );
}

function Input({ label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-black text-slate-600">{label}</span>
      <input {...props} className="mt-2 w-full rounded-lg border border-slate-200 p-3 font-bold outline-none focus:border-teal-600" />
      {error && <span className="text-xs font-bold text-red-600">{error}</span>}
    </label>
  );
}

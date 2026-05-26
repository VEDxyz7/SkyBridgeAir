"use client";

import { useQuery } from "@tanstack/react-query";
import { Armchair, BadgeCheck, Timer, WandSparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import type { Seat } from "@skybridge/types";
import { getFlight, SOCKET_URL } from "@/lib/api";
import { useBookingStore } from "@/store/booking-store";
import { EmptyState } from "@/components/motion-section";

export function SeatSelection({ flightId }: { flightId: string }) {
  const { data } = useQuery({ queryKey: ["flight", flightId], queryFn: () => getFlight(flightId) });
  const [liveSeats, setLiveSeats] = useState<Seat[]>([]);
  const selectedSeats = useBookingStore((state) => state.selectedSeats);
  const toggleSeat = useBookingStore((state) => state.toggleSeat);
  const setFlight = useBookingStore((state) => state.setFlight);

  useEffect(() => {
    if (data?.flight) setFlight(data.flight);
  }, [data?.flight, setFlight]);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socket.on("seats:sync", (payload: Seat[]) => setLiveSeats(payload.filter((seat) => seat.flightId === flightId)));
    socket.on("seat:updated", (seat: Seat) => {
      if (seat.flightId === flightId) {
        setLiveSeats((current) => current.map((item) => (item.id === seat.id ? seat : item)));
      }
    });
    return () => {
      socket.disconnect();
    };
  }, [flightId]);

  const seats = liveSeats.length ? liveSeats : data?.seats ?? [];
  const recommended = useMemo(() => seats.find((seat) => seat.status === "AVAILABLE" && ["A", "F"].includes(seat.column)), [seats]);

  function choose(seat: Seat) {
    if (seat.status === "BOOKED") return;
    io(SOCKET_URL, { transports: ["websocket"] }).emit("seat:lock", { seatId: seat.id });
    toggleSeat({ ...seat, status: "LOCKED", lockedUntil: new Date(Date.now() + 5 * 60 * 1000).toISOString() });
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_340px]">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="premium-card rounded-lg p-4 dark:text-white md:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-bold text-teal-700 dark:text-teal-200">{data?.flight.flightNo} · Live seat map</p>
            <h1 className="text-3xl font-black tracking-tight md:text-4xl">Choose your seats</h1>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-black text-amber-800 dark:bg-amber-300/15 dark:text-amber-200">
            <Timer size={16} /> Locks expire after 5 minutes
          </div>
        </div>
        <div className="mb-5 grid gap-2 text-xs font-black text-slate-500 sm:grid-cols-4 dark:text-slate-400">
          {[
            ["Available", "bg-white border-slate-200"],
            ["Selected", "bg-teal-700 border-teal-700"],
            ["Locked", "bg-amber-200 border-amber-300"],
            ["Booked", "bg-slate-300 border-slate-300"]
          ].map(([label, swatch]) => (
            <div key={label} className="flex items-center gap-2">
              <span className={`h-4 w-4 rounded ${swatch} border`} />
              {label}
            </div>
          ))}
        </div>
        <div className="mx-auto max-w-3xl rounded-[36px] border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 shadow-inner dark:border-slate-700 dark:from-slate-900 dark:to-slate-950 md:p-6">
          <div className="mx-auto mb-6 h-14 w-52 rounded-t-full bg-gradient-to-b from-slate-200 to-slate-100 shadow-inner dark:from-slate-700 dark:to-slate-800" />
          {seats.length === 0 ? <EmptyState title="Loading seat map" body="Live seat availability is syncing with the booking server." /> : <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {seats.map((seat) => {
              const selected = selectedSeats.some((item) => item.id === seat.id);
              return (
                <motion.button
                  key={seat.id}
                  onClick={() => choose(seat)}
                  disabled={seat.status === "BOOKED"}
                  title={`${seat.label} ${seat.cabinClass}`}
                  whileHover={seat.status === "BOOKED" ? undefined : { y: -2, scale: 1.04 }}
                  whileTap={seat.status === "BOOKED" ? undefined : { scale: 0.96 }}
                  className={`aspect-square rounded-md border text-xs font-black transition focus:outline-none focus:ring-4 focus:ring-teal-200 ${
                    seat.status === "BOOKED"
                      ? "cursor-not-allowed border-slate-300 bg-slate-300 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500"
                      : selected
                        ? "border-teal-700 bg-teal-700 text-white shadow-lg shadow-teal-900/20 ring-4 ring-teal-200"
                        : seat.status === "LOCKED"
                          ? "border-amber-300 bg-amber-200 text-amber-900"
                          : "border-slate-200 bg-white text-slate-700 shadow-sm hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-500 dark:hover:bg-teal-500/10"
                  }`}
                >
                  {seat.label}
                </motion.button>
              );
            })}
          </div>}
        </div>
      </motion.section>
      <aside className="glass h-fit rounded-lg p-5 lg:sticky lg:top-36">
        <div className="mb-4 flex items-center gap-2 font-black dark:text-white"><Armchair size={18} /> Selection</div>
        <div className="rounded-lg bg-white/86 p-4 dark:bg-slate-900/80">
          <p className="text-sm text-slate-500 dark:text-slate-400">AI seat recommendation</p>
          <p className="mt-1 flex items-center gap-2 font-black dark:text-white"><WandSparkles size={16} /> {recommended?.label ?? "Window aisle"}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Best balance of cabin zone, window access, and boarding speed.</p>
        </div>
        <div className="mt-4 space-y-2">
          {selectedSeats.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white/70 p-4 text-sm font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
              Pick a seat to start a live lock.
            </div>
          )}
          {selectedSeats.map((seat) => (
            <div key={seat.id} className="flex justify-between rounded-lg bg-white/88 p-3 text-sm font-bold dark:bg-slate-900/80 dark:text-slate-100">
              <span>{seat.label} · {seat.cabinClass}</span>
              <span>₹{seat.price.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/70 pt-4 dark:border-slate-700">
          <span className="font-bold">Total</span>
          <span className="text-2xl font-black">₹{selectedSeats.reduce((sum, seat) => sum + seat.price, 0).toLocaleString("en-IN")}</span>
        </div>
        <a href="/checkout" className="button-lift mt-5 flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-black text-white dark:bg-white dark:text-slate-950"><BadgeCheck size={18} /> Continue</a>
      </aside>
    </div>
  );
}

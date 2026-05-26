"use client";

import type { Flight, Seat } from "@skybridge/types";
import { create } from "zustand";

interface BookingState {
  selectedFlight: Flight | null;
  selectedSeats: Seat[];
  token: string;
  setFlight: (flight: Flight) => void;
  toggleSeat: (seat: Seat) => void;
  clearSeats: () => void;
  setToken: (token: string) => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedFlight: null,
  selectedSeats: [],
  token: "",
  setFlight: (flight) => set({ selectedFlight: flight, selectedSeats: [] }),
  toggleSeat: (seat) => {
    const exists = get().selectedSeats.some((item) => item.id === seat.id);
    set({ selectedSeats: exists ? get().selectedSeats.filter((item) => item.id !== seat.id) : [...get().selectedSeats, seat] });
  },
  clearSeats: () => set({ selectedSeats: [] }),
  setToken: (token) => set({ token })
}));

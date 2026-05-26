import { Router } from "express";
import QRCode from "qrcode";
import { z } from "zod";
import { bookings, flights, seats } from "../data.js";
import { requireAuth, validate } from "../middleware.js";

const router = Router();

router.get("/", (_request, response) => {
  response.json({ bookings });
});

router.post(
  "/",
  requireAuth,
  validate(
    z.object({
      body: z.object({
        flightId: z.string(),
        seatIds: z.array(z.string()).min(1),
        passengers: z.array(
          z.object({
            firstName: z.string().min(1),
            lastName: z.string().min(1),
            email: z.string().email(),
            phone: z.string().min(6),
            documentNumber: z.string().min(4)
          })
        )
      })
    })
  ),
  async (request, response) => {
    const flight = flights.find((item) => item.id === request.body.flightId);
    const selectedSeats = seats.filter((seat) => request.body.seatIds.includes(seat.id));
    if (!flight || selectedSeats.length !== request.body.seatIds.length) {
      response.status(404).json({ message: "Flight or seat not found" });
      return;
    }
    if (selectedSeats.some((seat) => seat.status === "BOOKED")) {
      response.status(409).json({ message: "One or more seats are already booked" });
      return;
    }

    const pnr = `SB${crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase()}`;
    const qrPayload = await QRCode.toDataURL(JSON.stringify({ pnr, flightNo: flight.flightNo, seats: selectedSeats.map((seat) => seat.label) }));
    for (const seat of selectedSeats) {
      seat.status = "BOOKED";
      seat.lockedUntil = null;
    }
    const booking = {
      id: `bkg-${crypto.randomUUID().slice(0, 8)}`,
      pnr,
      flight,
      seats: selectedSeats,
      passengers: request.body.passengers,
      totalAmount: selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
      status: "CONFIRMED" as const,
      qrPayload,
      createdAt: new Date().toISOString()
    };
    bookings.unshift(booking);
    response.status(201).json({ booking });
  }
);

router.post("/:id/cancel", requireAuth, (request, response) => {
  const booking = bookings.find((item) => item.id === request.params.id);
  if (!booking) {
    response.status(404).json({ message: "Booking not found" });
    return;
  }
  booking.status = "CANCELLED";
  for (const seat of booking.seats) {
    const storedSeat = seats.find((item) => item.id === seat.id);
    if (storedSeat) storedSeat.status = "AVAILABLE";
  }
  response.json({ booking });
});

export default router;

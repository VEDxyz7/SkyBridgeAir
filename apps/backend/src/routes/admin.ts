import { Router } from "express";
import { bookings, flights, seats } from "../data.js";
import { requireAuth } from "../middleware.js";

const router = Router();

router.get("/analytics", requireAuth, (_request, response) => {
  const revenue = bookings.filter((booking) => booking.status === "CONFIRMED").reduce((sum, booking) => sum + booking.totalAmount, 0);
  const bookedSeats = seats.filter((seat) => seat.status === "BOOKED").length;
  response.json({
    revenue,
    bookings: bookings.length,
    occupancyRate: Math.round((bookedSeats / seats.length) * 100),
    cancellations: bookings.filter((booking) => booking.status === "CANCELLED").length,
    popularRoutes: ["DEL-DXB", "BOM-SIN", "DEL-LHR"],
    flightsByStatus: {
      scheduled: flights.filter((flight) => flight.status === "SCHEDULED").length,
      delayed: flights.filter((flight) => flight.status === "DELAYED").length,
      cancelled: flights.filter((flight) => flight.status === "CANCELLED").length
    }
  });
});

router.post("/flights/:id/delay", requireAuth, (request, response) => {
  const flight = flights.find((item) => item.id === request.params.id);
  if (!flight) {
    response.status(404).json({ message: "Flight not found" });
    return;
  }
  flight.status = "DELAYED";
  response.json({ flight });
});

export default router;

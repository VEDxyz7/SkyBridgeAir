import { Router } from "express";
import { z } from "zod";
import { airports, flights, priceHistory, seats } from "../data.js";
import { validate } from "../middleware.js";
import { priceSignal, recalculatePrices } from "../services/pricing.js";

const router = Router();

router.get("/airports", (_request, response) => {
  response.json({ airports });
});

router.get("/trending", (_request, response) => {
  response.json({
    destinations: [
      { city: "Dubai", code: "DXB", fromPrice: 19800, note: "Flash fares live" },
      { city: "London", code: "LHR", fromPrice: 48900, note: "Premium cabins trending" },
      { city: "Singapore", code: "SIN", fromPrice: 28900, note: "Cheapest this week" }
    ],
    routes: ["DEL-DXB", "BOM-SIN", "DEL-LHR", "BLR-DXB"]
  });
});

router.get(
  "/search",
  validate(
    z.object({
      query: z.object({
        origin: z.string().optional(),
        destination: z.string().optional(),
        cabinClass: z.string().optional(),
        maxPrice: z.string().optional(),
        stops: z.string().optional()
      })
    })
  ),
  (request, response) => {
    recalculatePrices();
    const maxPrice = request.query.maxPrice ? Number(request.query.maxPrice) : Number.POSITIVE_INFINITY;
    const results = flights
      .filter((flight) => !request.query.origin || flight.origin.code === String(request.query.origin).toUpperCase())
      .filter((flight) => !request.query.destination || flight.destination.code === String(request.query.destination).toUpperCase())
      .filter((flight) => !request.query.cabinClass || flight.cabinClass === request.query.cabinClass)
      .filter((flight) => !request.query.stops || flight.stops === Number(request.query.stops))
      .filter((flight) => flight.currentPrice <= maxPrice)
      .map((flight) => ({ ...flight, priceSignal: priceSignal(flight.currentPrice, priceHistory(flight.id)) }));
    response.json({ results, total: results.length });
  }
);

router.get("/:id", (request, response) => {
  const flight = flights.find((item) => item.id === request.params.id);
  if (!flight) {
    response.status(404).json({ message: "Flight not found" });
    return;
  }
  response.json({
    flight,
    seats: seats.filter((seat) => seat.flightId === flight.id),
    priceHistory: priceHistory(flight.id)
  });
});

export default router;

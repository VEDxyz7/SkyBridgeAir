import { flights, seats } from "../data.js";

export function recalculatePrices() {
  for (const flight of flights) {
    const flightSeats = seats.filter((seat) => seat.flightId === flight.id);
    const occupied = flightSeats.filter((seat) => seat.status !== "AVAILABLE").length;
    const occupancy = occupied / Math.max(flightSeats.length, 1);
    const daysOut = Math.max(1, Math.ceil((new Date(flight.departureTime).getTime() - Date.now()) / 86400000));
    const urgency = daysOut < 7 ? 1.12 : daysOut < 21 ? 1.05 : 0.98;
    const demand = 1 + occupancy * 0.28;
    const flashSale = flight.flightNo.endsWith("2") ? 0.94 : 1;
    flight.currentPrice = Math.round(flight.basePrice * urgency * demand * flashSale);
    flight.seatsAvailable = flightSeats.filter((seat) => seat.status === "AVAILABLE").length;
  }
}

export function priceSignal(currentPrice: number, history: { price: number }[]) {
  const average = history.reduce((sum, item) => sum + item.price, 0) / Math.max(history.length, 1);
  if (currentPrice < average * 0.92) return "Price dropped";
  if (currentPrice < average) return "Cheapest this week";
  return "Price likely to rise";
}

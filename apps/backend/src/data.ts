import type { Airline, Airport, Booking, CabinClass, Flight, PricePoint, Seat } from "@skybridge/types";

const now = new Date("2026-06-12T08:00:00.000Z").getTime();

export const airports: Airport[] = [
  { id: "apt-del", code: "DEL", city: "Delhi", name: "Indira Gandhi International", country: "India" },
  { id: "apt-bom", code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Maharaj International", country: "India" },
  { id: "apt-blr", code: "BLR", city: "Bengaluru", name: "Kempegowda International", country: "India" },
  { id: "apt-dxb", code: "DXB", city: "Dubai", name: "Dubai International", country: "United Arab Emirates" },
  { id: "apt-lhr", code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom" },
  { id: "apt-sin", code: "SIN", city: "Singapore", name: "Changi", country: "Singapore" },
  { id: "apt-jfk", code: "JFK", city: "New York", name: "John F. Kennedy International", country: "United States" }
];

export const airlines: Airline[] = [
  { id: "air-sb", name: "SkyBridge Airways", code: "SB", brandColor: "#0f766e" },
  { id: "air-qa", name: "Qantara Air", code: "QA", brandColor: "#7c2d12" },
  { id: "air-nv", name: "NovaJet", code: "NV", brandColor: "#1d4ed8" }
];

const findAirport = (code: string) => airports.find((airport) => airport.code === code)!;
const findAirline = (code: string) => airlines.find((airline) => airline.code === code)!;

const route = (
  id: string,
  airline: string,
  flightNo: string,
  origin: string,
  destination: string,
  dayOffset: number,
  minutes: number,
  basePrice: number,
  cabinClass: CabinClass,
  stops = 0,
  layovers: string[] = []
): Flight => {
  const departure = new Date(now + dayOffset * 86400000 + 6 * 3600000);
  const arrival = new Date(departure.getTime() + minutes * 60000);
  const demand = 1 + ((dayOffset + stops + flightNo.length) % 5) * 0.045;
  const currentPrice = Math.round(basePrice * demand);
  return {
    id,
    flightNo,
    airline: findAirline(airline),
    origin: findAirport(origin),
    destination: findAirport(destination),
    departureTime: departure.toISOString(),
    arrivalTime: arrival.toISOString(),
    durationMinutes: minutes,
    stops,
    layovers,
    basePrice,
    currentPrice,
    refundable: stops === 0 || cabinClass !== "Economy",
    seatsAvailable: 30 - stops * 4,
    cabinClass,
    aircraft: cabinClass === "First" ? "Boeing 777-300ER" : "Airbus A350-900",
    status: "SCHEDULED"
  };
};

export const flights: Flight[] = [
  route("flt-101", "SB", "SB204", "DEL", "DXB", 2, 225, 21900, "Economy"),
  route("flt-102", "QA", "QA302", "DEL", "LHR", 3, 585, 48900, "Business", 1, ["DXB"]),
  route("flt-103", "NV", "NV118", "BOM", "SIN", 4, 320, 28900, "Premium Economy"),
  route("flt-104", "SB", "SB442", "BLR", "DXB", 5, 250, 24500, "Economy"),
  route("flt-105", "QA", "QA901", "DEL", "JFK", 6, 960, 72500, "First", 1, ["LHR"]),
  route("flt-106", "NV", "NV772", "BOM", "DXB", 2, 205, 19800, "Economy")
];

export const seats: Seat[] = flights.flatMap((flight) => {
  const cabins: CabinClass[] = ["First", "Business", "Premium Economy", "Economy"];
  return Array.from({ length: 42 }, (_, index) => {
    const row = Math.floor(index / 6) + 1;
    const column = ["A", "B", "C", "D", "E", "F"][index % 6];
    const cabinClass = row <= 1 ? "First" : row <= 3 ? "Business" : row <= 5 ? "Premium Economy" : "Economy";
    const classBump = cabins.indexOf(cabinClass) * -1;
    const booked = (row + column.charCodeAt(0) + flight.id.length) % 11 === 0;
    return {
      id: `${flight.id}-${row}${column}`,
      flightId: flight.id,
      label: `${row}${column}`,
      row,
      column,
      cabinClass,
      price: Math.max(2500, flight.currentPrice + classBump * 14000 + (column === "A" || column === "F" ? 1200 : 0)),
      status: booked ? "BOOKED" : "AVAILABLE",
      lockedUntil: null
    };
  });
});

export const bookings: Booking[] = [];

export const priceHistory = (flightId: string): PricePoint[] => {
  const flight = flights.find((item) => item.id === flightId) ?? flights[0];
  return Array.from({ length: 14 }, (_, index) => {
    const drift = Math.sin(index / 1.7) * 1700 + index * 180;
    return {
      date: new Date(Date.now() - (13 - index) * 86400000).toISOString().slice(0, 10),
      price: Math.max(3500, Math.round(flight.currentPrice + drift))
    };
  });
};

export function releaseExpiredLocks() {
  const currentTime = Date.now();
  for (const seat of seats) {
    if (seat.status === "LOCKED" && seat.lockedUntil && new Date(seat.lockedUntil).getTime() <= currentTime) {
      seat.status = "AVAILABLE";
      seat.lockedUntil = null;
    }
  }
}

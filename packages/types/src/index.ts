export type CabinClass = "Economy" | "Premium Economy" | "Business" | "First";
export type TripType = "one-way" | "round-trip" | "multi-city";
export type Role = "USER" | "ADMIN";

export interface Airport {
  id: string;
  code: string;
  city: string;
  name: string;
  country: string;
}

export interface Airline {
  id: string;
  name: string;
  code: string;
  brandColor: string;
}

export interface Flight {
  id: string;
  flightNo: string;
  airline: Airline;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  layovers: string[];
  basePrice: number;
  currentPrice: number;
  refundable: boolean;
  seatsAvailable: number;
  cabinClass: CabinClass;
  aircraft: string;
  status: "SCHEDULED" | "DELAYED" | "CANCELLED";
}

export interface Seat {
  id: string;
  flightId: string;
  label: string;
  row: number;
  column: string;
  cabinClass: CabinClass;
  price: number;
  status: "AVAILABLE" | "LOCKED" | "BOOKED";
  lockedUntil?: string | null;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  documentNumber: string;
}

export interface Booking {
  id: string;
  pnr: string;
  flight: Flight;
  seats: Seat[];
  passengers: Passenger[];
  totalAmount: number;
  status: "CONFIRMED" | "CANCELLED";
  qrPayload: string;
  createdAt: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface SearchRequest {
  tripType: TripType;
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string;
  passengers: number;
  cabinClass: CabinClass;
}

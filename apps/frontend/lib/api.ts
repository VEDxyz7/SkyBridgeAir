import type { Booking, Flight, PricePoint, Seat } from "@skybridge/types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000";

export interface SearchResponse {
  results: Array<Flight & { priceSignal: string }>;
  total: number;
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });
  if (!response.ok) {
    const error = (await response.json().catch(() => ({ message: "Request failed" }))) as { message?: string };
    throw new Error(error.message ?? "Request failed");
  }
  return response.json() as Promise<T>;
}

export function searchFlights(params: URLSearchParams) {
  return api<SearchResponse>(`/api/flights/search?${params.toString()}`);
}

export function getFlight(id: string) {
  return api<{ flight: Flight; seats: Seat[]; priceHistory: PricePoint[] }>(`/api/flights/${id}`);
}

export function getBookings() {
  return api<{ bookings: Booking[] }>("/api/bookings");
}

export function getAdminAnalytics(token: string) {
  return api<{
    revenue: number;
    bookings: number;
    occupancyRate: number;
    cancellations: number;
    popularRoutes: string[];
    flightsByStatus: Record<string, number>;
  }>("/api/admin/analytics", { headers: { Authorization: `Bearer ${token}` } });
}

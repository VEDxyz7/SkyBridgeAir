import type { Server } from "socket.io";
import { releaseExpiredLocks, seats } from "../data.js";

export function registerSeatSockets(io: Server) {
  setInterval(() => {
    releaseExpiredLocks();
    io.emit("seats:sync", seats);
  }, 15000);

  io.on("connection", (socket) => {
    socket.emit("seats:sync", seats);

    socket.on("seat:lock", ({ seatId }: { seatId: string }) => {
      releaseExpiredLocks();
      const seat = seats.find((item) => item.id === seatId);
      if (!seat || seat.status !== "AVAILABLE") {
        socket.emit("seat:error", { seatId, message: "Seat is no longer available" });
        return;
      }
      seat.status = "LOCKED";
      seat.lockedUntil = new Date(Date.now() + 5 * 60 * 1000).toISOString();
      io.emit("seat:updated", seat);
    });

    socket.on("seat:release", ({ seatId }: { seatId: string }) => {
      const seat = seats.find((item) => item.id === seatId);
      if (seat && seat.status === "LOCKED") {
        seat.status = "AVAILABLE";
        seat.lockedUntil = null;
        io.emit("seat:updated", seat);
      }
    });
  });
}

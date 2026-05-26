import "dotenv/config";
import compression from "compression";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import http from "http";
import { Server } from "socket.io";
import swaggerUi from "swagger-ui-express";
import adminRouter from "./routes/admin.js";
import authRouter from "./routes/auth.js";
import bookingsRouter from "./routes/bookings.js";
import flightsRouter from "./routes/flights.js";
import { errorHandler, env } from "./middleware.js";
import { registerSeatSockets } from "./socket/seats.js";
import { swaggerDocument } from "./swagger.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000", env.frontendOrigin],
    credentials: true
  }
});

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: ["http://localhost:3000", "http://127.0.0.1:3000", env.frontendOrigin], credentials: true }));
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use((request, _response, next) => {
  if (env.nodeEnv !== "test") console.log(`${request.method} ${request.path}`);
  next();
});
app.use(rateLimit({ windowMs: 60_000, limit: 240 }));

app.get("/health", (_request, response) => response.json({ status: "ok", service: "skybridge-api" }));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/auth", authRouter);
app.use("/api/flights", flightsRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/admin", adminRouter);
app.use(errorHandler);

registerSeatSockets(io);

server.listen(env.port, () => {
  console.log(`SkyBridge API running on http://localhost:${env.port}`);
  console.log(`Swagger docs available at http://localhost:${env.port}/docs`);
});

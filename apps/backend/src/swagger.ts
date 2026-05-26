export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "SkyBridge Air API",
    version: "1.0.0",
    description: "Flight search, real-time seats, booking, pricing, and admin operations."
  },
  servers: [{ url: "http://localhost:4000/api" }],
  paths: {
    "/flights/search": {
      get: {
        summary: "Search flights",
        parameters: [
          { name: "origin", in: "query", schema: { type: "string" } },
          { name: "destination", in: "query", schema: { type: "string" } },
          { name: "cabinClass", in: "query", schema: { type: "string" } }
        ],
        responses: { "200": { description: "Flight results" } }
      }
    },
    "/bookings": {
      post: {
        summary: "Create a confirmed booking with locked seats",
        responses: { "201": { description: "Booking created" }, "409": { description: "Seat conflict" } }
      }
    }
  }
};

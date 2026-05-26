# SkyBridge Air

SkyBridge Air is a production-shaped airline reservation and flight discovery platform inspired by Skyscanner, Google Flights, MakeMyTrip, Emirates, and Qatar Airways. It includes a Next.js 15 frontend, Express/Socket.IO backend, Prisma/PostgreSQL schema, mock inventory, JWT auth, real-time seat locking, dynamic pricing, dashboards, Swagger docs, Docker config, and deploy notes.

## Tech Stack

- Frontend: Next.js 15.3.2, React 19.1.0, TypeScript 5.8.3, Tailwind CSS 3.4.17, Radix/ShadCN-style components, Framer Motion, Zustand, TanStack Query, React Hook Form, Zod
- Backend: Node.js, Express 5.1.0, TypeScript, JWT, Socket.IO 4.8.1, Prisma 6.8.2
- Database: PostgreSQL with Prisma models, indexes, relations, optimistic version fields
- DevOps: npm workspaces, Docker Compose, GitHub Actions, Vercel/Railway/Neon-ready environment variables

## Exact Setup Steps

```bash
git clone <repo>
cd project
npm install
cp .env.example .env
docker compose -f docker/docker-compose.yml up -d
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open:

- Frontend: http://localhost:3000
- Backend health: http://localhost:4000/health
- Swagger docs: http://localhost:4000/docs

For a fast UI/API demo without Docker, `npm run dev` still works because the API serves seeded in-memory demo inventory while the Prisma schema remains ready for PostgreSQL migrations.

## Demo Accounts

- User: `demo@skybridge.dev` / `Demo@1234`
- Admin: `admin@skybridge.dev` / `Admin@1234`

## Product Surface

- Landing page with premium airline-style hero
- Flight search with one-way, round-trip, multi-city, flexible cabins, recent-style route shortcuts
- Results page with prices, layovers, availability, refundable labels, filters, sorting shell, and mobile cards
- Flight details and live seat map with 5-minute Socket.IO locks
- Checkout with passenger validation, mock payment, PNR, and boarding-pass confirmation
- Dashboard for trips, cancellation/rebook/download actions, loyalty points
- Saved flights and price alerts
- Admin dashboard for analytics, flight status simulation, pricing, aircraft, and bookings
- Prisma models for users, flights, airlines, airports, aircraft, seats, reservations, payments, notifications, saved flights, and price alerts

## Architecture

```mermaid
flowchart LR
  U["Traveler/Admin"] --> F["Next.js 15 App Router"]
  F --> Q["TanStack Query + Zustand"]
  Q --> API["Express REST API"]
  F --> S["Socket.IO Client"]
  S <--> WS["Socket.IO Seat Server"]
  API --> P["Prisma ORM"]
  P --> DB["PostgreSQL / Neon"]
  API --> SW["Swagger Docs"]
  API --> A["Dynamic Pricing + Booking Services"]
```

## Useful Commands

```bash
npm run dev
npm run build
npm run typecheck
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Testing Guide

User flow:

1. Open http://localhost:3000
2. Search `DEL` to `DXB`
3. Select `SB204`
4. Choose available seats from the seat map
5. Continue to checkout and submit the demo passenger
6. Confirm the generated ticket and visit the dashboard

Admin flow:

1. Visit `/admin`
2. Review revenue, occupancy, bookings, and on-time KPIs
3. Use the flight controls as the UI shell for edit, delay, cancel, and pricing simulations
4. Check API documentation at http://localhost:4000/docs

## Deployment

Frontend to Vercel:

```bash
NEXT_PUBLIC_API_URL=https://your-railway-api.up.railway.app
NEXT_PUBLIC_SOCKET_URL=https://your-railway-api.up.railway.app
```

Backend to Railway:

```bash
NODE_ENV=production
API_PORT=4000
JWT_SECRET=<strong-secret>
JWT_REFRESH_SECRET=<strong-refresh-secret>
DATABASE_URL=<neon-postgres-url>
FRONTEND_ORIGIN=https://your-vercel-app.vercel.app
```

Database on Neon:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Notes

- No remote images are required, so Next image domain errors are avoided.
- Default development environment variables are provided in code and `.env.example`.
- Socket.IO CORS is configured for localhost frontend origins.
- The app is optimized for stable localhost setup before external service integration.

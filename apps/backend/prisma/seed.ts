import { PrismaClient, CabinClass, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "demo@skybridge.dev" },
    update: {},
    create: {
      email: "demo@skybridge.dev",
      name: "Demo Traveler",
      role: Role.USER,
      passwordHash: await bcrypt.hash("Demo@1234", 10)
    }
  });

  await prisma.user.upsert({
    where: { email: "admin@skybridge.dev" },
    update: {},
    create: {
      email: "admin@skybridge.dev",
      name: "Admin Operator",
      role: Role.ADMIN,
      passwordHash: await bcrypt.hash("Admin@1234", 10)
    }
  });

  const airports = await Promise.all(
    [
      ["DEL", "Delhi", "Indira Gandhi International", "India"],
      ["BOM", "Mumbai", "Chhatrapati Shivaji Maharaj International", "India"],
      ["BLR", "Bengaluru", "Kempegowda International", "India"],
      ["DXB", "Dubai", "Dubai International", "United Arab Emirates"],
      ["LHR", "London", "Heathrow", "United Kingdom"],
      ["SIN", "Singapore", "Changi", "Singapore"]
    ].map(([code, city, name, country]) =>
      prisma.airport.upsert({ where: { code }, update: {}, create: { code, city, name, country } })
    )
  );

  const airline = await prisma.airline.upsert({
    where: { code: "SB" },
    update: {},
    create: { code: "SB", name: "SkyBridge Airways", brandColor: "#0f766e" }
  });

  const aircraft = await prisma.aircraft.create({
    data: { model: "Airbus A350-900", layout: { rows: 24, columns: ["A", "B", "C", "D", "E", "F"] } }
  });

  const [del, bom, blr, dxb, lhr, sin] = airports;
  const routes = [
    [del, dxb, "SB204", 21900, CabinClass.ECONOMY],
    [del, lhr, "SB302", 48900, CabinClass.BUSINESS],
    [bom, sin, "SB118", 28900, CabinClass.PREMIUM_ECONOMY],
    [blr, dxb, "SB442", 24500, CabinClass.ECONOMY]
  ] as const;

  for (let i = 0; i < routes.length; i += 1) {
    const [origin, destination, flightNo, price, cabinClass] = routes[i];
    const departureTime = new Date(Date.now() + (i + 2) * 86400000 + 8 * 3600000);
    const arrivalTime = new Date(departureTime.getTime() + (210 + i * 90) * 60000);
    const flight = await prisma.flight.upsert({
      where: { flightNo },
      update: {},
      create: {
        flightNo,
        airlineId: airline.id,
        originId: origin.id,
        destinationId: destination.id,
        aircraftId: aircraft.id,
        departureTime,
        arrivalTime,
        durationMinutes: Math.round((arrivalTime.getTime() - departureTime.getTime()) / 60000),
        stops: i === 1 ? 1 : 0,
        layovers: i === 1 ? ["DXB"] : [],
        basePrice: price,
        currentPrice: price + i * 1250,
        refundable: i % 2 === 0,
        cabinClass
      }
    });

    const seats = Array.from({ length: 36 }, (_, index) => {
      const row = Math.floor(index / 6) + 1;
      const column = ["A", "B", "C", "D", "E", "F"][index % 6];
      return {
        flightId: flight.id,
        label: `${row}${column}`,
        row,
        column,
        cabinClass,
        price: price + (row <= 2 ? 8000 : row <= 6 ? 3500 : 0)
      };
    });

    for (const seat of seats) {
      await prisma.seat.upsert({
        where: { flightId_label: { flightId: seat.flightId, label: seat.label } },
        update: {},
        create: seat
      });
    }
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env, signAccessToken, validate } from "../middleware.js";

const router = Router();

const users = [
  {
    id: "usr-demo",
    name: "Demo Traveler",
    email: "demo@skybridge.dev",
    role: "USER",
    passwordHash: bcrypt.hashSync("Demo@1234", 10),
    loyaltyTier: "Explorer",
    points: 18400
  },
  {
    id: "usr-admin",
    name: "Admin Operator",
    email: "admin@skybridge.dev",
    role: "ADMIN",
    passwordHash: bcrypt.hashSync("Admin@1234", 10),
    loyaltyTier: "Platinum",
    points: 92000
  }
];

router.post(
  "/login",
  validate(z.object({ body: z.object({ email: z.string().email(), password: z.string().min(6) }) })),
  async (request, response) => {
    const user = users.find((item) => item.email === request.body.email);
    if (!user || !(await bcrypt.compare(request.body.password, user.passwordHash))) {
      response.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const payload = { sub: user.id, email: user.email, role: user.role, name: user.name };
    response.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role, loyaltyTier: user.loyaltyTier, points: user.points },
      accessToken: signAccessToken(payload),
      refreshToken: jwt.sign(payload, env.jwtRefreshSecret, { expiresIn: "7d" })
    });
  }
);

router.post(
  "/signup",
  validate(z.object({ body: z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) }) })),
  async (request, response) => {
    if (users.some((item) => item.email === request.body.email)) {
      response.status(409).json({ message: "Account already exists" });
      return;
    }
    const user = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      name: request.body.name,
      email: request.body.email,
      role: "USER",
      passwordHash: await bcrypt.hash(request.body.password, 10),
      loyaltyTier: "Explorer",
      points: 0
    };
    users.push(user);
    response.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  }
);

export default router;

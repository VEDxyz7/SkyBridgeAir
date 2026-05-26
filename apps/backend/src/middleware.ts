import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.API_PORT ?? 4000),
  jwtSecret: process.env.JWT_SECRET ?? "dev-super-secret-change-before-deploy",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? "dev-refresh-secret-change-before-deploy",
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:3000"
};

export function signAccessToken(payload: object) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: "20m" });
}

export function requireAuth(request: Request, response: Response, next: NextFunction) {
  const token = request.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    response.status(401).json({ message: "Missing bearer token" });
    return;
  }
  try {
    response.locals.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch {
    response.status(401).json({ message: "Invalid or expired token" });
  }
}

export function validate<T extends z.ZodTypeAny>(schema: T) {
  return (request: Request, response: Response, next: NextFunction) => {
    const parsed = schema.safeParse({ body: request.body, query: request.query, params: request.params });
    if (!parsed.success) {
      response.status(400).json({ message: "Validation failed", issues: parsed.error.flatten() });
      return;
    }
    next();
  };
}

export function errorHandler(error: Error, _request: Request, response: Response, _next: NextFunction) {
  console.error(error);
  response.status(500).json({ message: "Unexpected server error", requestId: crypto.randomUUID() });
}

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export type Role = "ADMIN" | "AGENT" | "USER";

export interface AuthUser {
  id: string;
  role: Role;
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}

const TOKEN_TTL = "8h";

function secret(): string | undefined {
  const value = process.env.JWT_SECRET;
  return value && value.length >= 32 ? value : undefined;
}

export function signToken(user: AuthUser): string {
  const key = secret();
  if (!key) throw new Error("JWT_SECRET is missing or shorter than 32 characters");
  return jwt.sign({ role: user.role }, key, { subject: user.id, expiresIn: TOKEN_TTL });
}

/** Rejects the request unless it carries a valid `Authorization: Bearer <token>` header. */
export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const key = secret();
  if (!key) {
    return res.status(503).json({ message: "La autenticación no está configurada en el servidor" });
  }

  const header = req.headers.authorization ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Iniciá sesión para continuar" });
  }

  try {
    const payload = jwt.verify(token, key) as jwt.JwtPayload;
    if (!payload.sub || !payload.role) throw new Error("Invalid token payload");
    req.user = { id: payload.sub, role: payload.role as Role };
    return next();
  } catch {
    return res.status(401).json({ message: "La sesión expiró o no es válida" });
  }
}

/** Use after requireAuth: lets the request through only for the given roles. */
export function requireRole(...roles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "No tenés permiso para esta acción" });
    }
    return next();
  };
}

/** Public reads, protected writes: GET and HEAD pass; anything else needs one of the roles. */
export function protectWrites(...roles: Role[]) {
  const allow = requireRole(...roles);
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") return next();
    return requireAuth(req, res, () => allow(req, res, next));
  };
}

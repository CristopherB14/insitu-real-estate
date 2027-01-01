"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signToken = signToken;
exports.requireAuth = requireAuth;
exports.requireRole = requireRole;
exports.protectWrites = protectWrites;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const TOKEN_TTL = "8h";
function secret() {
    const value = process.env.JWT_SECRET;
    return value && value.length >= 32 ? value : undefined;
}
function signToken(user) {
    const key = secret();
    if (!key)
        throw new Error("JWT_SECRET is missing or shorter than 32 characters");
    return jsonwebtoken_1.default.sign({ role: user.role }, key, { subject: user.id, expiresIn: TOKEN_TTL });
}
/** Rejects the request unless it carries a valid `Authorization: Bearer <token>` header. */
function requireAuth(req, res, next) {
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
        const payload = jsonwebtoken_1.default.verify(token, key);
        if (!payload.sub || !payload.role)
            throw new Error("Invalid token payload");
        req.user = { id: payload.sub, role: payload.role };
        return next();
    }
    catch {
        return res.status(401).json({ message: "La sesión expiró o no es válida" });
    }
}
/** Use after requireAuth: lets the request through only for the given roles. */
function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "No tenés permiso para esta acción" });
        }
        return next();
    };
}
/** Public reads, protected writes: GET and HEAD pass; anything else needs one of the roles. */
function protectWrites(...roles) {
    const allow = requireRole(...roles);
    return (req, res, next) => {
        if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS")
            return next();
        return requireAuth(req, res, () => allow(req, res, next));
    };
}

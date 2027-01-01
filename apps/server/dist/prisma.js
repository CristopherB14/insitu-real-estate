"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("@prisma/client");
const globalForPrisma = global;
function createClient() {
    return new client_1.PrismaClient({
        // Query logging is slow and can leak data, so production logs only problems.
        log: process.env.NODE_ENV === "production" ? ["warn", "error"] : ["query", "info", "warn", "error"],
        // Password hashes never leave the database unless a query asks for them explicitly.
        omit: { user: { password: true } },
    });
}
exports.prisma = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production")
    globalForPrisma.prisma = exports.prisma;

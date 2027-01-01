import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma?: ReturnType<typeof createClient> };

function createClient() {
  return new PrismaClient({
    // Query logging is slow and can leak data, so production logs only problems.
    log: process.env.NODE_ENV === "production" ? ["warn", "error"] : ["query", "info", "warn", "error"],
    // Password hashes never leave the database unless a query asks for them explicitly.
    omit: { user: { password: true } },
  });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

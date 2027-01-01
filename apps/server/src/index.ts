import express from "express";
import cors from "cors";
import favoritesRouter from "./routes/favoritos";
import propertiesRouter from "./routes/propiedades";
import authRoutes from "./routes/auth";
import adminRoutes from "./routes/admin";
import usersRouter from "./routes/users";
import ventasRouter from "./routes/ventas";
import inmobiliariasRoutes from "./routes/inmobiliarias";
import clientsRouter from "./routes/clients";
import dotenv from "dotenv";
import { protectWrites, requireAuth, requireRole } from "./middleware/auth";
import { prisma } from "./prisma";

dotenv.config();

const app = express();

// CORS y parseo de JSON
// Auth travels in the Authorization header, not cookies, so credentials are not needed.
// CORS_ORIGIN can narrow the allowed origin in production.
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
app.use(express.json()); // ⚠️ Esto es fundamental para req.body

// Rutas
app.get("/", (req, res) => {
  res.json({ message: "API funcionando ✅" });
});

// Health check that also touches the database. A scheduled GitHub Action calls it so the
// free Postgres instance is never paused for inactivity.
app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", database: "up" });
  } catch {
    res.status(503).json({ status: "degraded", database: "down" });
  }
});

app.use("/ventas", requireAuth, requireRole("ADMIN"), ventasRouter);
app.use("/favorites", requireAuth, favoritesRouter);
app.use("/properties", protectWrites("ADMIN"), propertiesRouter);
app.use("/auth", authRoutes);
app.use("/admin", requireAuth, requireRole("ADMIN"), adminRoutes);
app.use("/users", requireAuth, requireRole("ADMIN"), usersRouter);
app.use("/inmobiliarias", protectWrites("ADMIN"), inmobiliariasRoutes);
app.use("/clients", requireAuth, requireRole("ADMIN"), clientsRouter);

// Iniciar servidor
const PORT = process.env.PORT || 5127;
app.listen(PORT, () => console.log("Server running on port", PORT));

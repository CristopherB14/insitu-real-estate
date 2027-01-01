"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/clients.ts
const express_1 = require("express");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
/**
 * 📋 Obtener todos los clientes
 */
router.get("/", async (req, res) => {
    try {
        const clients = await prisma_1.prisma.client.findMany({
            orderBy: { createdAt: "desc" },
        });
        res.json(clients);
    }
    catch (err) {
        console.error("❌ Error al obtener clientes:", err);
        res.status(500).json({ error: "Error al obtener clientes" });
    }
});
/**
 * ➕ Crear un cliente
 */
router.post("/", async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        if (!name) {
            return res.status(400).json({ error: "El nombre es obligatorio" });
        }
        // Verificamos si el email ya existe
        if (email) {
            const existing = await prisma_1.prisma.client.findUnique({ where: { email } });
            if (existing) {
                return res.status(400).json({ error: "Cliente con este email ya existe" });
            }
        }
        const newClient = await prisma_1.prisma.client.create({
            data: {
                name,
                email: email || null,
                phone: phone || null,
            },
        });
        res.status(201).json(newClient);
    }
    catch (err) {
        console.error("❌ Error al crear cliente:", err.message);
        res.status(500).json({ error: err.message });
    }
});
/**
 * 🗑️ Eliminar cliente
 */
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await prisma_1.prisma.client.delete({ where: { id } });
        res.json({ message: "Cliente eliminado correctamente" });
    }
    catch (err) {
        console.error("❌ Error al eliminar cliente:", err);
        res.status(500).json({ error: "Error al eliminar cliente" });
    }
});
exports.default = router;

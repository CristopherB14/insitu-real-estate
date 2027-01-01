"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/users.ts
const express_1 = require("express");
const prisma_1 = require("../prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const router = (0, express_1.Router)();
/**
 * 📋 Obtener todos los usuarios
 */
router.get("/", async (req, res) => {
    try {
        const users = await prisma_1.prisma.user.findMany();
        res.json(users);
    }
    catch (err) {
        console.error("❌ Error al obtener usuarios:", err);
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
});
/**
 * ➕ Crear un usuario
 */
router.post("/", async (req, res) => {
    try {
        const { email, password, role, name, inmobiliariaId } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: "Email y contraseña son obligatorios" });
        }
        const existing = await prisma_1.prisma.user.findUnique({ where: { email } });
        if (existing) {
            return res.status(400).json({ error: "Usuario ya existe" });
        }
        const newUser = await prisma_1.prisma.user.create({
            data: {
                email,
                password: await bcryptjs_1.default.hash(password, 10),
                role: role || "USER",
                name: name || email, // si no envías nombre, usamos email
                inmobiliariaId: inmobiliariaId || null,
            },
        });
        res.status(201).json(newUser);
    }
    catch (err) {
        console.error("❌ Error al crear usuario:", err.message);
        res.status(500).json({ error: "Error al crear usuario" });
    }
});
/**
 * 🗑️ Eliminar usuario
 */
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await prisma_1.prisma.user.delete({ where: { id } });
        res.json({ message: "Usuario eliminado correctamente" });
    }
    catch (err) {
        console.error("❌ Error al eliminar usuario:", err);
        res.status(500).json({ error: "Error al eliminar usuario" });
    }
});
exports.default = router;

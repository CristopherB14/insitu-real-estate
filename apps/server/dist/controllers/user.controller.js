"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUserRole = exports.getUserById = exports.getAllUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Obtener todos los usuarios
const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                inmobiliaria: { select: { name: true } },
            },
            orderBy: { createdAt: "desc" },
        });
        res.json(users);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener los usuarios" });
    }
};
exports.getAllUsers = getAllUsers;
// Obtener un usuario por ID
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await prisma.user.findUnique({
            where: { id },
            include: {
                inmobiliaria: true,
                favorites: true,
                properties: true,
            },
        });
        if (!user)
            return res.status(404).json({ error: "Usuario no encontrado" });
        res.json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener el usuario" });
    }
};
exports.getUserById = getUserById;
// Actualizar rol del usuario
const updateUserRole = async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    try {
        const updated = await prisma.user.update({
            where: { id },
            data: { role },
        });
        res.json(updated);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar el rol del usuario" });
    }
};
exports.updateUserRole = updateUserRole;
// Eliminar usuario
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.user.delete({ where: { id } });
        res.json({ message: "Usuario eliminado correctamente" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar el usuario" });
    }
};
exports.deleteUser = deleteUser;

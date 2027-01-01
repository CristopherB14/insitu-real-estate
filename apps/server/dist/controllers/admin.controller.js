"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSale = exports.getAllSales = exports.deleteProperty = exports.createProperty = exports.getAllProperties = exports.deleteUser = exports.updateUserRole = exports.getAllUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/* ======================================
   🧑‍💼 USUARIOS
====================================== */
// Obtener todos los usuarios (excepto passwords)
const getAllUsers = async (_req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
                inmobiliaria: { select: { name: true } },
            },
            orderBy: { createdAt: "desc" },
        });
        res.json(users);
    }
    catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
};
exports.getAllUsers = getAllUsers;
// Cambiar rol de un usuario
const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        const updated = await prisma.user.update({
            where: { id },
            data: { role },
        });
        res.json(updated);
    }
    catch (error) {
        console.error("Error al actualizar rol:", error);
        res.status(500).json({ error: "Error al actualizar rol" });
    }
};
exports.updateUserRole = updateUserRole;
// Eliminar usuario
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.user.delete({ where: { id } });
        res.json({ message: "Usuario eliminado" });
    }
    catch (error) {
        console.error("Error al eliminar usuario:", error);
        res.status(500).json({ error: "Error al eliminar usuario" });
    }
};
exports.deleteUser = deleteUser;
/* ======================================
   🏠 PROPIEDADES
====================================== */
// Listar todas las propiedades con agente e inmobiliaria
const getAllProperties = async (_req, res) => {
    try {
        const properties = await prisma.property.findMany({
            include: {
                agent: { select: { id: true, name: true, email: true } },
                inmobiliaria: { select: { id: true, name: true } },
                sale: true,
            },
            orderBy: { createdAt: "desc" },
        });
        res.json(properties);
    }
    catch (error) {
        console.error("Error al obtener propiedades:", error);
        res.status(500).json({ error: "Error al obtener propiedades" });
    }
};
exports.getAllProperties = getAllProperties;
// Crear una nueva propiedad
const createProperty = async (req, res) => {
    try {
        const { title, description, price, type, operation, address, city, country, m2_total, m2_covered, bedrooms, bathrooms, amenities, latitude, longitude, inmobiliariaId, agentId, } = req.body;
        const property = await prisma.property.create({
            data: {
                title,
                description,
                price,
                type,
                operation,
                address,
                city,
                country,
                m2_total,
                m2_covered,
                bedrooms,
                bathrooms,
                amenities,
                latitude,
                longitude,
                inmobiliariaId,
                agentId,
                status: "DRAFT",
            },
        });
        res.status(201).json(property);
    }
    catch (error) {
        console.error("Error al crear propiedad:", error);
        res.status(500).json({ error: "Error al crear propiedad" });
    }
};
exports.createProperty = createProperty;
// Eliminar propiedad
const deleteProperty = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.property.delete({ where: { id } });
        res.json({ message: "Propiedad eliminada" });
    }
    catch (error) {
        console.error("Error al eliminar propiedad:", error);
        res.status(500).json({ error: "Error al eliminar propiedad" });
    }
};
exports.deleteProperty = deleteProperty;
/* ======================================
   💰 VENTAS
====================================== */
// Listar todas las ventas con detalle de propiedad y cliente
const getAllSales = async (_req, res) => {
    try {
        const sales = await prisma.sale.findMany({
            include: {
                property: { select: { title: true, price: true } },
                agent: { select: { name: true } },
                client: { select: { name: true, email: true } },
            },
            orderBy: { date: "desc" },
        });
        res.json(sales);
    }
    catch (error) {
        console.error("Error al obtener ventas:", error);
        res.status(500).json({ error: "Error al obtener ventas" });
    }
};
exports.getAllSales = getAllSales;
// Crear una nueva venta
const createSale = async (req, res) => {
    try {
        const { propertyId, agentId, clientId, price, notes } = req.body;
        const sale = await prisma.sale.create({
            data: {
                propertyId,
                agentId,
                clientId,
                price,
                notes,
            },
        });
        // Actualizar estado de la propiedad
        await prisma.property.update({
            where: { id: propertyId },
            data: { status: "ARCHIVED" },
        });
        res.status(201).json(sale);
    }
    catch (error) {
        console.error("Error al crear venta:", error);
        res.status(500).json({ error: "Error al crear venta" });
    }
};
exports.createSale = createSale;

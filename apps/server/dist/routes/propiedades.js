"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
const STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"];
const toStatus = (value) => STATUSES.includes(value) ? value : undefined;
const toInt = (value) => value === undefined || value === null || value === "" ? null : Number(value);
/** Fields an admin may set on a property. Anything else in the body is ignored. */
function propertyFields(body) {
    const fields = {};
    for (const key of ["title", "description", "type", "operation", "address", "city", "country", "amenities", "inmobiliariaId", "agentId"]) {
        if (body[key] !== undefined)
            fields[key] = body[key];
    }
    if (body.price !== undefined)
        fields.price = Number(body.price);
    for (const key of ["m2_total", "m2_covered", "bedrooms", "bathrooms"]) {
        if (body[key] !== undefined)
            fields[key] = toInt(body[key]);
    }
    const status = toStatus(body.status);
    if (status) {
        fields.status = status;
        if (status === "PUBLISHED")
            fields.publishedAt = new Date();
    }
    return fields;
}
/**
 * 📄 Obtener todas las propiedades
 */
router.get("/", async (req, res) => {
    try {
        // Public listing: only published properties, newest first, with their photos.
        const propiedades = await prisma_1.prisma.property.findMany({
            where: { status: "PUBLISHED" },
            orderBy: { publishedAt: "desc" },
            include: {
                agent: { select: { id: true, name: true, email: true } },
                inmobiliaria: true,
                photos: { orderBy: { sort: "asc" } },
            },
        });
        res.json(propiedades);
    }
    catch (error) {
        console.error("Error al obtener propiedades:", error);
        res.status(500).json({ error: "Error al obtener propiedades" });
    }
});
/**
 * 🔍 Obtener una propiedad por ID
 */
router.get("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const propiedad = await prisma_1.prisma.property.findUnique({
            where: { id },
            include: {
                agent: { select: { id: true, name: true, email: true } },
                inmobiliaria: true,
                photos: { orderBy: { sort: "asc" } },
            },
        });
        if (!propiedad)
            return res.status(404).json({ error: "Propiedad no encontrada" });
        res.json(propiedad);
    }
    catch (error) {
        console.error("Error al obtener propiedad:", error);
        res.status(500).json({ error: "Error al obtener propiedad" });
    }
});
/**
 * ➕ Crear una nueva propiedad
 */
router.post("/", async (req, res) => {
    try {
        const newProperty = await prisma_1.prisma.property.create({
            data: propertyFields(req.body),
        });
        res.status(201).json(newProperty);
    }
    catch (error) {
        console.error("❌ Error al crear propiedad:", error.message);
        res.status(400).json({ error: "No se pudo crear la propiedad. Revisá los datos." });
    }
});
/**
 * ✏️ Actualizar una propiedad existente
 */
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const updated = await prisma_1.prisma.property.update({
            where: { id },
            data: propertyFields(req.body),
        });
        res.json(updated);
    }
    catch (error) {
        console.error("Error al actualizar propiedad:", error);
        res.status(500).json({ error: "Error al actualizar propiedad" });
    }
});
/**
 * 🗑️ Eliminar una propiedad
 */
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        // Photos and favorites belong to the property; a sold property keeps its sale record.
        await prisma_1.prisma.$transaction([
            prisma_1.prisma.propertyPhoto.deleteMany({ where: { propertyId: id } }),
            prisma_1.prisma.favorite.deleteMany({ where: { propertyId: id } }),
            prisma_1.prisma.property.delete({ where: { id } }),
        ]);
        res.json({ message: "Propiedad eliminada correctamente" });
    }
    catch (error) {
        console.error("Error al eliminar propiedad:", error);
        res.status(500).json({ error: "Error al eliminar propiedad" });
    }
});
exports.default = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../prisma");
// Mounted behind requireAuth: the user always comes from the token, never from the request.
const router = (0, express_1.Router)();
// Obtener favoritos del usuario
router.get("/", async (req, res) => {
    const favorites = await prisma_1.prisma.favorite.findMany({
        where: { userId: req.user.id },
        include: { property: { include: { photos: { orderBy: { sort: "asc" } } } } },
    });
    res.json(favorites);
});
// Agregar favorito
router.post("/", async (req, res) => {
    const { propertyId } = req.body;
    if (!propertyId)
        return res.status(400).json({ error: "Falta la propiedad" });
    try {
        const favorite = await prisma_1.prisma.favorite.create({
            data: { userId: req.user.id, propertyId },
        });
        res.json(favorite);
    }
    catch (err) {
        res.status(400).json({ error: "Ya existe en favoritos o propiedad inválida" });
    }
});
// Eliminar favorito
router.delete("/:propertyId", async (req, res) => {
    const { propertyId } = req.params;
    try {
        await prisma_1.prisma.favorite.delete({
            where: { userId_propertyId: { userId: req.user.id, propertyId } },
        });
        res.json({ message: "Eliminado de favoritos" });
    }
    catch (err) {
        res.status(400).json({ error: "No existe en favoritos" });
    }
});
exports.default = router;

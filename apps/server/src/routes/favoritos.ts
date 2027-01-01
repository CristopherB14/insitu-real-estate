import { Router, Response } from "express";
import { prisma } from "../prisma";
import { AuthRequest } from "../middleware/auth";

// Mounted behind requireAuth: the user always comes from the token, never from the request.
const router = Router();

// Obtener favoritos del usuario
router.get("/", async (req: AuthRequest, res: Response) => {
  const favorites = await prisma.favorite.findMany({
    where: { userId: req.user!.id },
    include: { property: { include: { photos: { orderBy: { sort: "asc" } } } } },
  });
  res.json(favorites);
});

// Agregar favorito
router.post("/", async (req: AuthRequest, res: Response) => {
  const { propertyId } = req.body;
  if (!propertyId) return res.status(400).json({ error: "Falta la propiedad" });

  try {
    const favorite = await prisma.favorite.create({
      data: { userId: req.user!.id, propertyId },
    });
    res.json(favorite);
  } catch (err) {
    res.status(400).json({ error: "Ya existe en favoritos o propiedad inválida" });
  }
});

// Eliminar favorito
router.delete("/:propertyId", async (req: AuthRequest, res: Response) => {
  const { propertyId } = req.params;

  try {
    await prisma.favorite.delete({
      where: { userId_propertyId: { userId: req.user!.id, propertyId } },
    });
    res.json({ message: "Eliminado de favoritos" });
  } catch (err) {
    res.status(400).json({ error: "No existe en favoritos" });
  }
});

export default router;

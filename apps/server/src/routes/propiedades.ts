import { Router, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../prisma";

const router = Router();

const STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
type Status = (typeof STATUSES)[number];
const toStatus = (value: unknown): Status | undefined =>
  STATUSES.includes(value as Status) ? (value as Status) : undefined;
const toInt = (value: unknown) =>
  value === undefined || value === null || value === "" ? null : Number(value);

/** Fields an admin may set on a property. Anything else in the body is ignored. */
function propertyFields(body: Record<string, unknown>) {
  const fields: Record<string, unknown> = {};
  for (const key of ["title", "description", "type", "operation", "address", "city", "country", "amenities", "inmobiliariaId", "agentId"]) {
    if (body[key] !== undefined) fields[key] = body[key];
  }
  if (body.price !== undefined) fields.price = Number(body.price);
  for (const key of ["m2_total", "m2_covered", "bedrooms", "bathrooms"]) {
    if (body[key] !== undefined) fields[key] = toInt(body[key]);
  }
  const status = toStatus(body.status);
  if (status) {
    fields.status = status;
    if (status === "PUBLISHED") fields.publishedAt = new Date();
  }
  return fields;
}

/**
 * 📄 Obtener todas las propiedades
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    // Public listing: only published properties, newest first, with their photos.
    const propiedades = await prisma.property.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      include: {
        agent: { select: { id: true, name: true, email: true } },
        inmobiliaria: true,
        photos: { orderBy: { sort: "asc" } },
      },
    });
    res.json(propiedades);
  } catch (error) {
    console.error("Error al obtener propiedades:", error);
    res.status(500).json({ error: "Error al obtener propiedades" });
  }
});

/**
 * 🔍 Obtener una propiedad por ID
 */
router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const propiedad = await prisma.property.findUnique({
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
  } catch (error) {
    console.error("Error al obtener propiedad:", error);
    res.status(500).json({ error: "Error al obtener propiedad" });
  }
});

/**
 * ➕ Crear una nueva propiedad
 */
router.post("/", async (req: Request, res: Response) => {
  try {

    const newProperty = await prisma.property.create({
      data: propertyFields(req.body) as Prisma.PropertyUncheckedCreateInput,
    });

    res.status(201).json(newProperty);
  } catch (error: any) {
    console.error("❌ Error al crear propiedad:", error.message);
    res.status(400).json({ error: "No se pudo crear la propiedad. Revisá los datos." });
  }
});

/**
 * ✏️ Actualizar una propiedad existente
 */
router.put("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const updated = await prisma.property.update({
      where: { id },
      data: propertyFields(req.body),
    });
    res.json(updated);
  } catch (error) {
    console.error("Error al actualizar propiedad:", error);
    res.status(500).json({ error: "Error al actualizar propiedad" });
  }
});

/**
 * 🗑️ Eliminar una propiedad
 */
router.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // Photos and favorites belong to the property; a sold property keeps its sale record.
    await prisma.$transaction([
      prisma.propertyPhoto.deleteMany({ where: { propertyId: id } }),
      prisma.favorite.deleteMany({ where: { propertyId: id } }),
      prisma.property.delete({ where: { id } }),
    ]);
    res.json({ message: "Propiedad eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar propiedad:", error);
    res.status(500).json({ error: "Error al eliminar propiedad" });
  }
});

export default router;

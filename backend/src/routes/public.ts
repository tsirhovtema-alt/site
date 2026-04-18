import { Router } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";

const router = Router();

router.get("/content", async (_, res) => {
  const [categories, products, banners] = await Promise.all([
    prisma.category.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.banner.findMany({ where: { active: true }, orderBy: { createdAt: "desc" } }),
  ]);
  res.json({ categories, products, banners });
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = z.coerce.number().int().positive().parse(req.params.id);
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(product);
  } catch {
    res.status(400).json({ error: "Invalid id" });
  }
});

export default router;

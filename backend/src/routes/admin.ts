import bcrypt from "bcryptjs";
import { Router, Response } from "express";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import { z } from "zod";
import prisma from "../lib/prisma";
import { authRequired } from "../middleware/auth";
import { verifyTurnstile } from "../middleware/turnstile";
import { bannerSchema, categorySchema, productSchema } from "../schemas";

const router = Router();
const jwtSecret = process.env.JWT_SECRET ?? "change-me";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

function setAdminCookie(res: Response, token: string) {
  res.cookie("admin_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 10,
  });
}

// ─── Auth ────────────────────────────────────────────────────────────────────

router.post("/login", authLimiter, verifyTurnstile, async (req, res) => {
  try {
    const login = z.string().min(3).max(64).parse(req.body.login);
    const password = z.string().min(6).max(120).parse(req.body.password);
    const admin = await prisma.adminUser.findUnique({ where: { login } });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    const token = jwt.sign({ id: admin.id, login: admin.login }, jwtSecret, { expiresIn: "10h" });
    setAdminCookie(res, token);
    res.json({ ok: true });
  } catch {
    res.status(400).json({ error: "Bad request" });
  }
});

router.post("/logout", authRequired, (_, res) => {
  res.clearCookie("admin_token");
  res.json({ ok: true });
});

router.get("/session", authRequired, (_, res) => {
  res.json({ ok: true });
});

// ─── Categories ──────────────────────────────────────────────────────────────

router.get("/categories", authRequired, async (_, res) => {
  res.json(await prisma.category.findMany({ orderBy: { createdAt: "asc" } }));
});

router.post("/categories", authRequired, async (req, res) => {
  const data = categorySchema.parse(req.body);
  res.status(201).json(await prisma.category.create({ data }));
});

router.put("/categories/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  res.json(await prisma.category.update({ where: { id }, data: categorySchema.parse(req.body) }));
});

router.delete("/categories/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  await prisma.category.delete({ where: { id } });
  res.status(204).send();
});

// ─── Products ────────────────────────────────────────────────────────────────

router.get("/products", authRequired, async (_, res) => {
  res.json(await prisma.product.findMany({ orderBy: { createdAt: "desc" } }));
});

router.post("/products", authRequired, async (req, res) => {
  const data = productSchema.parse(req.body);
  res.status(201).json(await prisma.product.create({ data }));
});

router.put("/products/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  res.json(await prisma.product.update({ where: { id }, data: productSchema.parse(req.body) }));
});

router.delete("/products/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  await prisma.product.delete({ where: { id } });
  res.status(204).send();
});

// ─── Banners ─────────────────────────────────────────────────────────────────

router.get("/banners", authRequired, async (_, res) => {
  res.json(await prisma.banner.findMany({ orderBy: { createdAt: "desc" } }));
});

router.post("/banners", authRequired, async (req, res) => {
  const data = bannerSchema.parse(req.body);
  res.status(201).json(await prisma.banner.create({ data }));
});

router.put("/banners/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  res.json(await prisma.banner.update({ where: { id }, data: bannerSchema.parse(req.body) }));
});

router.delete("/banners/:id", authRequired, async (req, res) => {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  await prisma.banner.delete({ where: { id } });
  res.status(204).send();
});

// ─── Orders (read-only) ──────────────────────────────────────────────────────

router.get("/orders", authRequired, async (_, res) => {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: { product: true },
      },
    },
  });
  res.json(orders);
});

export default router;

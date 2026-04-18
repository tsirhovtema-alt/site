import { Router } from "express";
import prisma from "../lib/prisma";
import { orderSchema } from "../schemas";
import { sendTelegramOrder } from "../lib/telegram";
import { verifyTurnstile } from "../middleware/turnstile";

const router = Router();

router.post("/", verifyTurnstile, async (req, res) => {
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const products = await prisma.product.findMany({
    where: { id: { in: parsed.data.items.map((item) => item.productId) } },
  });

  const productsMap = new Map(
    products.map((p) => [p.id, { price: Number(p.price), title: p.title }])
  );

  const total = parsed.data.items.reduce((acc, item) => {
    return acc + (productsMap.get(item.productId)?.price ?? 0) * item.quantity;
  }, 0);

  const order = await prisma.order.create({
    data: {
      customerName: parsed.data.customerName,
      phone: parsed.data.phone,
      address: parsed.data.address,
      deliveryType: parsed.data.deliveryType,
      paymentType: parsed.data.paymentType,
      total,
      items: {
        create: parsed.data.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: productsMap.get(item.productId)?.price ?? 0,
        })),
      },
    },
  });

  await sendTelegramOrder({
    id: order.id,
    customerName: order.customerName,
    phone: order.phone,
    address: order.address,
    deliveryType: order.deliveryType,
    paymentType: order.paymentType ?? undefined,
    total,
    items: parsed.data.items.map((item) => ({
      title: productsMap.get(item.productId)?.title ?? "?",
      quantity: item.quantity,
      price: productsMap.get(item.productId)?.price ?? 0,
    })),
  });

  res.status(201).json({ orderId: order.id });
});

export default router;

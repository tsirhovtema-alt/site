import { z } from "zod";

export const productSchema = z.object({
  title: z.string().min(2).max(80),
  description: z.string().min(4).max(400),
  imageUrl: z.string().min(1).max(500),
  weightGram: z.number().int().positive(),
  price: z.number().positive(),
  categoryId: z.number().int().positive(),
});

export const categorySchema = z.object({
  title: z.string().min(2).max(60),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .min(2)
    .max(60),
});

const BANNER_POSITIONS = [
  "top left", "top center", "top right",
  "center left", "center center", "center right",
  "bottom left", "bottom center", "bottom right",
] as const;

export const bannerSchema = z.object({
  title: z.string().max(120).optional().default(""),
  subtitle: z.string().max(160).optional().default(""),
  imageUrl: z.string().min(1).max(500),
  position: z.enum(BANNER_POSITIONS).optional().default("center center"),
  ctaText: z.string().max(40).optional().default(""),
  ctaLink: z.string().max(120).optional().default("/"),
  active: z.boolean(),
});

export const orderSchema = z
  .object({
    customerName: z.string().min(2).max(80),
    phone: z.string().min(8).max(20),
    address: z.string().max(200).optional(),
    deliveryType: z.enum(["DELIVERY", "PICKUP"]),
    paymentType: z.enum(["CASH", "CARD"]).optional(),
    items: z.array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().min(1).max(20),
      })
    ),
  })
  .superRefine((value, ctx) => {
    if (value.deliveryType === "DELIVERY" && !value.address) {
      ctx.addIssue({
        path: ["address"],
        code: z.ZodIssueCode.custom,
        message: "Address is required for delivery",
      });
    }
    if (value.deliveryType === "DELIVERY" && !value.paymentType) {
      ctx.addIssue({
        path: ["paymentType"],
        code: z.ZodIssueCode.custom,
        message: "Payment type is required for delivery",
      });
    }
  });

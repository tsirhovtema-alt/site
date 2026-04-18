export type Category = {
  id: number;
  title: string;
  slug: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  weightGram: number;
  price: string | number;
  categoryId: number;
  category?: Category;
};

export type Banner = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  position: string;
  ctaText: string;
  ctaLink: string;
  active: boolean;
};

export type CartItem = {
  productId: number;
  quantity: number;
};

export type OrderItem = {
  id: number;
  productId: number;
  quantity: number;
  price: string | number;
  product: Product;
};

export type Order = {
  id: number;
  customerName: string;
  phone: string;
  address?: string | null;
  deliveryType: "DELIVERY" | "PICKUP";
  paymentType?: "CASH" | "CARD" | null;
  total: string | number;
  createdAt: string;
  items: OrderItem[];
};

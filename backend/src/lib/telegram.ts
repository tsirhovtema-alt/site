type TelegramOrderItem = {
  title: string;
  quantity: number;
  price: number;
};

type TelegramOrderData = {
  id: number;
  customerName: string;
  phone: string;
  address?: string | null;
  deliveryType: string;
  paymentType?: string | null;
  total: number;
  items: TelegramOrderItem[];
};

export async function sendTelegramOrder(order: TelegramOrderData) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const deliveryLabel = order.deliveryType === "DELIVERY" ? "Доставка" : "Самовывоз";
  const paymentLabel =
    order.paymentType === "CASH" ? "Наличными курьеру" : order.paymentType === "CARD" ? "Картой курьеру" : "—";

  const itemsList = order.items
    .map((i) => `  • ${i.title} × ${i.quantity} — ${(i.price * i.quantity).toFixed(0)} ₽`)
    .join("\n");

  const text = [
    `🦐 <b>Новый заказ #${order.id}</b>`,
    ``,
    `👤 <b>${order.customerName}</b>`,
    `📞 ${order.phone}`,
    `🚚 ${deliveryLabel}${order.address ? `: ${order.address}` : ""}`,
    `💳 ${paymentLabel}`,
    ``,
    `<b>Состав:</b>`,
    itemsList,
    ``,
    `<b>Итого: ${order.total.toFixed(0)} ₽</b>`,
  ].join("\n");

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  }).catch((err) => console.error("Telegram notification failed:", err));
}

import { NextFunction, Request, Response } from "express";

/**
 * Verifies a Yandex SmartCaptcha token sent as `cfToken` in the request body.
 * Docs: https://yandex.cloud/ru/docs/smartcaptcha/concepts/validation
 *
 * If YANDEX_CAPTCHA_SECRET is not set or equals "dev", verification is skipped
 * so development works without a real Yandex Cloud account.
 */
export async function verifyTurnstile(req: Request, res: Response, next: NextFunction) {
  const secret = process.env.YANDEX_CAPTCHA_SECRET ?? "";

  // Skip in dev / when secret is not configured
  if (!secret || secret === "dev") {
    next();
    return;
  }

  const token: unknown = req.body?.cfToken;
  if (!token || typeof token !== "string" || token === "dev-token") {
    res.status(400).json({ error: "CAPTCHA токен отсутствует" });
    return;
  }

  try {
    const params = new URLSearchParams({
      secret,
      token,
      ip: req.ip ?? "",
    });

    const resp = await fetch(
      `https://smartcaptcha.yandexcloud.net/validate?${params.toString()}`,
      { method: "GET" }
    );

    const data = (await resp.json()) as { status: string; message?: string };

    if (data.status !== "ok") {
      res.status(400).json({ error: "Проверка CAPTCHA не пройдена" });
      return;
    }

    next();
  } catch {
    res.status(500).json({ error: "Не удалось проверить CAPTCHA" });
  }
}

"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

declare global {
  interface Window {
    smartCaptcha?: {
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          hl?: string;
        }
      ) => number;
      reset: (widgetId: number) => void;
      destroy: (widgetId: number) => void;
    };
  }
}

type Props = {
  siteKey: string;
  onSuccess: (token: string) => void;
  onExpire?: () => void;
};

export const YandexCaptcha = forwardRef<{ reset: () => void }, Props>(
  function YandexCaptcha({ siteKey, onSuccess, onExpire }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<number | null>(null);

    // DEV mode: если ключ — плейсхолдер, капча не рисуется и сразу возвращаем dev-токен
    const isDev = !siteKey || siteKey === "dev";

    useImperativeHandle(ref, () => ({
      reset: () => {
        if (widgetIdRef.current !== null && window.smartCaptcha) {
          window.smartCaptcha.reset(widgetIdRef.current);
        }
      },
    }));

    useEffect(() => {
      if (isDev) {
        // Передаём dev-токен, бэкенд с тестовым секретом его пропустит
        onSuccess("dev-token");
        return;
      }

      function render() {
        if (!containerRef.current || !window.smartCaptcha) return;
        if (widgetIdRef.current !== null) return;
        widgetIdRef.current = window.smartCaptcha.render(containerRef.current, {
          sitekey: siteKey,
          callback: onSuccess,
          "expired-callback": onExpire,
          hl: "ru",
        });
      }

      if (window.smartCaptcha) {
        render();
        return;
      }

      // Загружаем скрипт Яндекса если ещё не загружен
      const existing = document.querySelector(
        'script[src*="smartcaptcha.yandexcloud.net"]'
      );
      if (existing) {
        // Скрипт уже в DOM — ждём инициализации
        const iv = setInterval(() => {
          if (window.smartCaptcha) { clearInterval(iv); render(); }
        }, 100);
        return () => clearInterval(iv);
      }

      const script = document.createElement("script");
      script.src = "https://smartcaptcha.yandexcloud.net/captcha.js";
      script.async = true;
      script.defer = true;
      script.onload = render;
      document.body.appendChild(script);

      return () => {
        if (widgetIdRef.current !== null && window.smartCaptcha) {
          window.smartCaptcha.destroy(widgetIdRef.current);
          widgetIdRef.current = null;
        }
      };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [siteKey]);

    if (isDev) return null;

    return <div ref={containerRef} />;
  }
);

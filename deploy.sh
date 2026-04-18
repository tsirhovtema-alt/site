#!/usr/bin/env bash
# ============================================================
# deploy.sh — Деплой / обновление сайта на VPS
# Запускай из папки проекта: bash deploy.sh
# ============================================================
set -e

echo "==> Загружаю последние изменения..."
git pull origin main 2>/dev/null || true

echo "==> Пересобираю образы и запускаю контейнеры..."
docker compose -f docker-compose.prod.yml up -d --build

echo "==> Удаляю устаревшие образы..."
docker image prune -f

echo ""
echo "✅  Готово! Сайт запущен."
echo "   Порт 80  → http://ВАШ_IP_ИЛИ_ДОМЕН"
echo ""
echo "   Посмотреть логи:  docker compose -f docker-compose.prod.yml logs -f"
echo "   Остановить:       docker compose -f docker-compose.prod.yml down"

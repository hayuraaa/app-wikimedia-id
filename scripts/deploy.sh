#!/usr/bin/env bash
# Deploy di server: pull, build, reload PM2, lalu bersihkan cache halaman (ISR).
#
# Selama build, proses PM2 lama masih jalan dan bisa menulis HTML dari build lama
# ke .next/server/app. Revalidate semua halaman setelah reload memastikan tidak ada
# halaman yang merujuk ke file JS lama (ChunkLoadError / "Application error").
#
# Pemakaian: ./scripts/deploy.sh
# Variabel opsional: PM2_APP (nama proses PM2), SITE_URL, REVALIDATE_SECRET

set -euo pipefail

cd "$(dirname "$0")/.."

PM2_APP="${PM2_APP:-wikimedia}"
SITE_URL="${SITE_URL:-https://wikimedia.or.id}"

# Ambil REVALIDATE_SECRET dari file env kalau belum di-set
if [ -z "${REVALIDATE_SECRET:-}" ]; then
  for f in .env.production.local .env.local .env.production .env; do
    if [ -f "$f" ] && grep -q '^REVALIDATE_SECRET=' "$f"; then
      REVALIDATE_SECRET="$(grep '^REVALIDATE_SECRET=' "$f" | tail -1 | cut -d= -f2- | tr -d '"'"'"'')"
      break
    fi
  done
fi

if [ -z "${REVALIDATE_SECRET:-}" ]; then
  echo "REVALIDATE_SECRET tidak ditemukan" >&2
  exit 1
fi

echo "→ git pull"
git pull --ff-only

echo "→ npm ci"
npm ci

echo "→ next build"
npm run build

echo "→ pm2 reload $PM2_APP"
pm2 reload "$PM2_APP" --update-env

# Tunggu server baru siap
for _ in $(seq 1 30); do
  if curl -fs -o /dev/null "$SITE_URL/"; then break; fi
  sleep 2
done

echo "→ revalidate semua halaman"
curl -fsS -X POST "$SITE_URL/api/revalidate" \
  -H "X-Revalidate-Secret: $REVALIDATE_SECRET" \
  -H "Content-Type: application/json" -d '{"all":true}'
echo

# Panaskan halaman utama supaya pengunjung pertama langsung dapat versi baru
for p in / /rubrik /ruang-pers /acara /karier /media /laporan-tahunan; do
  curl -fs -o /dev/null "$SITE_URL$p" || true
done

echo "✓ Deploy selesai"

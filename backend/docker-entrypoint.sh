#!/bin/sh
set -e

if [ "$NODE_ENV" = "production" ]; then
  echo "[production] Migrating db"
  npx prisma migrate deploy

  echo "[production] Seeding db"
  npx prisma db seed

  echo "[production] Starting app"
  exec npm run start
elif [ "$NODE_ENV" = "development" ]; then
  echo "[development] Migrating db"
  npx prisma migrate dev

  echo "[development] Seeding db"
  npx prisma db seed

  echo "[development] Starting app"
  exec npm run start:dev
else
  echo "Unknown environment detected! Exiting..."
  exit 1
fi



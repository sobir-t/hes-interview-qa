#!/bin/sh
set -e
: "${DATABASE_URL:?DATABASE_URL is required}"
: "${AUTH_SECRET:?AUTH_SECRET is required}"

echo ">>> Synchronizing local database schema..."
./node_modules/.bin/prisma db push --skip-generate

echo ">>> Starting Next.js application..."
exec npm start

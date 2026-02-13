#!/bin/bash
# Run the Next.js frontend
cd "$(dirname "$0")/../frontend"
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
fi
[ -f .env.local ] || cp .env.local.example .env.local
echo "Starting frontend at http://localhost:3000"
npm run dev

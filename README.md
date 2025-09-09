
GreenEd — Gamified Environmental Education (MVP)
Overview

GreenEd is a gamified web platform (MVP) for environmental education: lessons, challenges, proof uploads, verification worker (mocked), gamification, and portfolio export.

Quickstart (dev)

Requirements: Node 18+, pnpm (or npm with minor changes).

Install root deps:

pnpm install
pnpm run install:all

Configure .env using .env.example.

Run Prisma (server):

cd server
npx prisma db push
node prisma/seed.js

Start dev servers:

pnpm dev

Frontend on http://localhost:5173
and backend on http://localhost:4000

Tests
cd server
pnpm test

Notes

This scaffold uses mocked Vision & Plant.id clients. Replace with real SDKs and API keys.

CLI assumes pnpm; adapt to npm/yarn if needed.
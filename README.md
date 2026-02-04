# Chatbot LM Studio (NestJS + Fastify + React)

Backend NestJS (Fastify) avec une route `/chat` qui proxifie vers votre API LM Studio, et frontend React minimal pour chatter.

## Prérequis
- Node.js 18+
- LM Studio API accessible (ex: `http://localhost:1234/v1/chat/completions`)

## Démarrage rapide

```bash
# backend
cd backend
cp ../.env.example .env
npm install
npm run start:dev

# frontend (nouvelle fenêtre)
cd frontend
npm install
npm run dev -- --host
```

Le frontend écoute par défaut sur http://localhost:5173 et appelle le backend sur `VITE_API_BASE_URL` (par défaut http://localhost:3000).

## Configuration
- `.env` (backend) :
  - `LM_STUDIO_API_URL` : endpoint LM Studio
  - `LM_STUDIO_MODEL` : nom du modèle
  - `LM_STUDIO_API_KEY` : optionnel, Bearer token
  - `LM_STUDIO_TEMPERATURE` : float
- `.env` (frontend) :
  - `VITE_API_BASE_URL` : URL du backend

## Endpoints
- `POST /chat` body `{ "message": "...", "model?": "..." }`

## Build/Prod
```bash
cd backend && npm run build
node dist/main.js

cd frontend && npm run build
npm run preview
```

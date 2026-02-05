# LM Studio Chatbot Monorepo (NestJS + Fastify + React)

This repo is a small monorepo that connects a NestJS backend to a local LM Studio model and a minimal React UI.

- **Backend**: NestJS + Fastify, uses `@lmstudio/sdk` to talk to LM Studio.
- **Frontend**: Vite + React, sends chat messages to the backend.

## Requirements
- Node.js 18+
- LM Studio installed and running (model loaded)

## Quick start

```bash
# install workspace deps
npm install

# backend env
cp backend/.env.example backend/.env

# frontend env
cp frontend/.env.example frontend/.env

# run both apps (turborepo)
npm run dev
```

- Backend defaults to `http://localhost:3000`
- Frontend defaults to `http://localhost:5173`

## Environment variables

**backend/.env**
- `PORT=3000`
- `LM_STUDIO_MODEL=your-model-name`
- `LM_STUDIO_CLIENT_IDENTIFIER` (optional)
- `LM_STUDIO_CLIENT_PASSKEY` (optional)

**frontend/.env**
- `VITE_API_BASE_URL=http://localhost:3000`

## Backend endpoints

The backend is split into:
- **Respond module**: only the `respond` family (implemented)
- **Utility module**: placeholders for other SDK methods (currently not implemented)

### Respond endpoints (implemented)
- `POST /chat/respond` (body = `ChatLike`)
- `POST /chat/respond/string` (body: `{ "message": "..." }`)
- `POST /chat/respond/messages` (body: `ChatInput`)
- `POST /chat/respond/message` (body: `ChatMessageInput`)
- `POST /chat/respond/history` (body: `ChatHistoryData`)
- `POST /chat/respond/chat` (body: `Chat`)

**Example (simple string)**
```bash
curl -X POST http://localhost:3000/chat/respond/string \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'
```

> Note: `respond` is **stateless**. You must send the full chat history you want the model to consider on each call.

## Scripts

From repo root:
- `npm run dev` – run backend + frontend (turbo)
- `npm run build` – build all apps
- `npm run lint` / `npm run format` / `npm run clean`

From app folders:
- `backend/npm run dev` – NestJS watch mode
- `frontend/npm run dev` – Vite dev server

## Build / production

```bash
# backend
cd backend
npm run build
node dist/main.js

# frontend
cd ../frontend
npm run build
npm run preview
```

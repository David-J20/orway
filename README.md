# ORWAY LAB | Jiménez Chacón

Plataforma web de personalización textil e identidad visual con IA.

## Stack

- **Frontend:** Next.js + TypeScript + Tailwind
- **Backend:** Python + FastAPI
- **Base de datos:** PostgreSQL
- **IA:** OpenAI, Claude, Gemini (multi-proveedor)
- **Infraestructura:** Docker Compose (dev) → Railway / Render (deploy)

## Estructura

```
orway/
├── frontend/         # Next.js
├── backend/          # FastAPI
├── docker-compose.yml
├── .env.example
└── README.md
```

## Inicio rápido

1. Copia las variables de entorno:
   ```bash
   cp .env.example .env
   ```

2. Levanta todo el stack:
   ```bash
   docker compose up --build
   ```

3. Servicios disponibles:
   - Frontend: http://localhost:3000
   - Backend (FastAPI docs): http://localhost:8000/docs
   - Postgres: localhost:5433 (expuesto en 5433 para no colisionar con otros Postgres locales)

## Desarrollo

Ver `frontend/README.md` y `backend/README.md` para detalles de cada servicio.

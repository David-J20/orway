# ORWAY LAB — Frontend

Next.js 15 (App Router) + TypeScript + Tailwind CSS.

## Estructura

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── components/
│       └── HealthBadge.tsx
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
└── Dockerfile
```

## Variables de entorno

- `NEXT_PUBLIC_API_URL` — URL pública del backend (default: `http://localhost:8000`).

## Desarrollo

Levantar todo desde la raíz del monorepo:

```bash
docker compose up --build
```

App en http://localhost:3000.

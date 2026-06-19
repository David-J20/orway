# ORWAY LAB — Backend

FastAPI + SQLAlchemy (async) + PostgreSQL.

## Estructura

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py          # App entry point
│   ├── config.py        # Settings via pydantic-settings
│   └── database.py      # Async SQLAlchemy engine + session
├── requirements.txt
├── Dockerfile
└── .dockerignore
```

## Endpoints iniciales

- `GET /`         → metadata básica
- `GET /health`   → verifica conexión a Postgres
- `GET /docs`     → Swagger UI

## Desarrollo

Levantar todo el stack desde la raíz:

```bash
docker compose up --build
```

Hot-reload activo gracias a `uvicorn --reload`.

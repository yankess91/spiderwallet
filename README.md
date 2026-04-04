# SpiderWallet

SpiderWallet to nowoczesna aplikacja fullstack do zarządzania budżetem osobistym. Repozytorium zawiera:

- **Backend**: .NET 8 / ASP.NET Core Web API z Clean Architecture.
- **Frontend**: React + TypeScript + Vite + MUI.
- **Baza**: PostgreSQL.
- **Cache/sesje/rate limiting**: Redis.
- **Konteneryzacja**: Docker + Docker Compose.

## Architektura

Szczegóły: [docs/architecture.md](docs/architecture.md).

## Szybki start

```bash
cp .env.example .env

docker compose up --build
```

- API: http://localhost:8080/swagger
- Frontend: http://localhost:5173
- Mailhog: http://localhost:8025

## Struktura

```text
src/
  backend/
    SpiderWallet.Api/
    SpiderWallet.Application/
    SpiderWallet.Domain/
    SpiderWallet.Infrastructure/
    SpiderWallet.Tests/
  frontend/
```

## MVP i V2

- Plan MVP: [docs/mvp-plan.md](docs/mvp-plan.md)
- Plan V2: [docs/v2-plan.md](docs/v2-plan.md)

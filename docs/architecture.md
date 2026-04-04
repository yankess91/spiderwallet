# SpiderWallet - Architektura

## 1. Clean Architecture

- **Domain**: encje, value objects, reguły biznesowe.
- **Application**: use-case'y, DTO, walidatory, kontrakty (interfejsy).
- **Infrastructure**: EF Core, Redis, JWT, e-mail, kryptografia, Argon2id, repozytoria.
- **Api**: kontrolery REST, middleware, konfiguracja Swagger/Serilog/rate limiting/secure headers.

## 2. Zasady SOLID

- SRP: osobne serwisy: `TokenService`, `PasswordHasher`, `FieldEncryptionService`.
- OCP: interfejsy dla hash, tokenów i e-mail.
- LSP/ISP: małe interfejsy aplikacyjne (`IAuthService`, `IStatsService`).
- DIP: Application nie zależy od Infrastructure.

## 3. Bezpieczeństwo

- Hasła: Argon2id + per-user salt.
- JWT + refresh token rotowany.
- Confirm e-mail przed pełnym dostępem.
- Field-level encryption (`amount`, `description`, `notes`) w AES-GCM.
- Blind index / HMAC index dla filtrowania po zaszyfrowanych polach.
- Rate limiting per IP/user.
- Audit log dla loginów i operacji finansowych.
- FluentValidation + global exception middleware.
- Secure headers (CSP, HSTS, X-Content-Type-Options, X-Frame-Options).

## 4. Model domenowy (high level)

- User
- RefreshToken
- Income
- Expense
- SavingsSnapshot
- RetirementContribution (IKE/IKZE)
- Category
- Tag
- AuditLog

## 5. Komponenty frontend

- Layout z lewym, chowanym sidebar.
- Dashboard premium (KPI + wykresy line/bar/area/donut/stacked).
- Moduły: Auth, Transactions, Savings, Retirement, Stats.
- Dark/Light mode.

## 6. Integracje

- PostgreSQL: źródło prawdy.
- Redis: cache dashboardu, sesje refresh-token blacklist, rate limiter counters.
- SMTP/Mailhog: potwierdzenie rejestracji.

## 7. Schemat REST

Opis endpointów: [docs/rest-api.md](docs/rest-api.md).

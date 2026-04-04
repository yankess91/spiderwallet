# REST API (v1)

## Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/confirm-email`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`

## Incomes
- `GET /api/v1/incomes`
- `POST /api/v1/incomes`
- `PUT /api/v1/incomes/{id}`
- `DELETE /api/v1/incomes/{id}`

## Expenses
- `GET /api/v1/expenses`
- `POST /api/v1/expenses`
- `PUT /api/v1/expenses/{id}`
- `DELETE /api/v1/expenses/{id}`

## Savings
- `GET /api/v1/savings/summary`
- `GET /api/v1/savings/history`

## IKE / IKZE
- `GET /api/v1/retirement/summary`
- `POST /api/v1/retirement/contributions`

## Statistics
- `GET /api/v1/stats/dashboard`
- `GET /api/v1/stats/trends?range=12m`

## Categories / Tags
- `GET /api/v1/categories`
- `POST /api/v1/categories`
- `GET /api/v1/tags`
- `POST /api/v1/tags`

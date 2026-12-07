# Downbot

Full-stack authentication application for an AI chat platform.

## Run locally

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Configure MongoDB and JWT secrets in `backend/.env`.

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` to `http://localhost:5000`.

## Authentication endpoints

All responses use:

```json
{ "success": true, "message": "Login successful", "data": {} }
```

Failure responses use:

```json
{ "success": false, "message": "Validation failed", "errors": [] }
```

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

# KEDT Backend — Neon PostgreSQL

The reaction and view-count API uses Neon PostgreSQL so all visitors share the same counters while the Express API remains deployed on Vercel.

## Required environment variables

| Variable | Required | Description |
|---|---:|---|
| `DATABASE_URL` | Yes | Neon pooled PostgreSQL connection string. The Vercel-managed Neon integration can inject it automatically. |
| `IP_HASH_SECRET` | Yes | Long random secret used to HMAC-hash visitor IP addresses. Raw IP addresses are not stored. |
| `CORS_ORIGINS` | Recommended | Comma-separated browser origins, e.g. `https://kedt.ir,https://www.kedt.ir`. |
| `PORT` | Local only | Local Express port; defaults to `5000`. |

Generate `IP_HASH_SECRET` with:

```bash
openssl rand -hex 32
```

Do not commit `.env` files or paste database credentials into source control.

## Vercel setup

1. Keep this Vercel project's Root Directory set to `Backend`.
2. In Vercel Marketplace, install the Neon integration and connect a PostgreSQL database to this Backend project. Select Production and Preview environments. The integration provides `DATABASE_URL`.
3. Add `IP_HASH_SECRET` as a sensitive environment variable in Vercel.
4. Add `CORS_ORIGINS` with `https://kedt.ir,https://www.kedt.ir` (add any preview frontend origins only if needed).
5. Redeploy the Backend after environment variables are connected.
6. Keep the Frontend's `NEXT_PUBLIC_API_URL` pointed at the deployed Backend origin, without a trailing slash.

Before deploying, run `src/migrations/001_reactions.sql` once in the Neon SQL Editor. The API intentionally does not run schema DDL during visitor requests, keeping the request path fast and database permissions minimal.

## API endpoints

- `GET /health` — checks database connectivity and verifies the migration is installed.
- `GET /reaction` — records one view per hashed visitor IP and returns shared view/like/dislike totals.
- `POST /reaction/like` — records one like per hashed visitor IP.
- `POST /reaction/dislike` — records one dislike per hashed visitor IP.

The unique partial indexes make duplicate view and vote submissions safe under concurrent Vercel function invocations. A visitor can submit either a like or a dislike, not both.

## Local development

```bash
npm install
cp .env.example .env
npm run server
```

Set `DATABASE_URL` to a Neon development/branch connection string and set `IP_HASH_SECRET` before starting the API.

## Notes

- Vercel Functions have a read-only deployment filesystem apart from temporary `/tmp` storage. A local SQLite file is therefore not a durable shared database for this deployment model.
- Visitor IP addresses are HMAC-hashed before storage. The current anti-duplicate policy is IP-based, so visitors behind the same public IP may share a vote/view identity.
- Existing MongoDB reaction records are not automatically imported. Keep the old MongoDB database intact until any desired historical counts have been exported and migrated deliberately.

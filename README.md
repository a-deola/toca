# Toca

Toca is a web application project with a Next.js frontend and a Hono API. The repository is a small monorepo managed with npm workspaces and Turborepo.

## Project structure

- `apps/web` — Next.js app and project documentation, served on port 3000 during development.
- `apps/api` — Hono API running through Cloudflare Wrangler, served on port 4000 during development.

## Requirements

- Node.js (use a current LTS release)
- npm 10.9.8 or compatible

## Run locally

Install dependencies from the repository root:

```sh
npm install
```

Start the frontend and API in development mode:

```sh
npm run dev
```

Open <http://localhost:3000> for the web app. The API is available at <http://localhost:4000>; its interactive API documentation is at <http://localhost:4000/api>.

The API's database health check needs a PostgreSQL connection string. Copy `apps/api/.env.example` to `apps/api/.env` and set `DATABASE_URL` to your database URL. The basic API health check at `/health` does not require a database; `/health/db` reports whether the database is configured and reachable.

## Useful commands

Run these from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start all workspace development servers |
| `npm run build` | Build all workspaces that define a build script |
| `npm run typecheck` | Type-check all workspaces that define a typecheck script |

To work on one app, use its workspace scripts:

```sh
npm run dev --workspace=client
npm run dev --workspace=api
```

The frontend also provides `npm run lint --workspace=client`. The API can be deployed with `npm run deploy --workspace=api` using a configured Cloudflare account.

## API endpoints

- `GET /` — API welcome message
- `GET /health` — API health status
- `GET /health/db` — PostgreSQL connectivity status
- `GET /api` — Swagger UI
- `GET /doc` — OpenAPI document

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

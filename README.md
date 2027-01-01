<h1 align="center">InSitu</h1>
<p align="center"><b>Real-estate listings for agencies.</b><br/>A full-stack platform where agencies publish properties, agents track sales and buyers save favorites.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge" alt="React with Vite" />
  <img src="https://img.shields.io/badge/Express-5-111827?style=for-the-badge" alt="Express 5" />
  <img src="https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=for-the-badge" alt="Prisma and PostgreSQL" />
</p>

<p align="center">
  <img src="docs/images/home.png" alt="InSitu home page" width="85%" />
</p>

## What it does

- **Listings** for sale or rent, with type (house, apartment, PH, office, lot...), size, rooms, amenities, location and photos.
- **Publication workflow**: each property moves from draft to published to archived.
- **Agencies and agents**: every property belongs to an agency and an agent.
- **Favorites**: registered users save the properties they like.
- **Sales tracking**: agents record each sale with its client, price and date.
- **Admin panel** to manage users and roles, properties and sales.
- **Roles**: `ADMIN`, `AGENT` and `USER`.
- **Token-based auth**: login returns a signed JWT; the server checks it and the user's role on every protected route.

## Architecture

```mermaid
flowchart LR
    W[apps/web<br/>React + Vite + Tailwind] -- REST / JSON --> S[apps/server<br/>Express 5 + TypeScript]
    S -- Prisma ORM --> D[(PostgreSQL)]
```

| Part | Stack |
| --- | --- |
| Frontend | React 18, React Router, Axios, Tailwind CSS, Vite |
| Backend | Node.js, Express 5, TypeScript, JWT auth with role checks, bcrypt password hashing |
| Data | PostgreSQL with Prisma ORM and migrations |

## Data model

```mermaid
erDiagram
    AGENCY ||--o{ USER : employs
    AGENCY ||--o{ PROPERTY : lists
    USER ||--o{ PROPERTY : "manages (agent)"
    PROPERTY ||--o{ PROPERTY_PHOTO : has
    USER ||--o{ FAVORITE : saves
    PROPERTY ||--o{ FAVORITE : "saved in"
    PROPERTY ||--o| SALE : "sold in"
    CLIENT ||--o{ SALE : buys
    USER ||--o{ SALE : "closes (agent)"
```

## API overview

| Resource | Endpoints | Access |
| --- | --- | --- |
| Auth | `POST /auth/register`, `POST /auth/login` | Public |
| Properties | list, detail, create, update, delete | Reads public, writes `ADMIN` |
| Agencies | list, detail, create, update, delete | Reads public, writes `ADMIN` |
| Favorites | list, add, remove | Signed-in user, always their own |
| Users, clients and sales | list, create, delete | `ADMIN` |
| Admin | users and roles, properties, sales | `ADMIN` |

## Project structure

```
apps/
├── web/                    React single-page app (Vite)
│   ├── src/pages/          Screens: home, listings, property detail, favorites, login, admin
│   ├── src/components/     Navbar, property card, loading state, route guard
│   ├── src/services/       Axios client (adds the session token) and API calls
│   ├── src/context/        Auth context that keeps the signed-in user
│   ├── src/hooks/          useAuth and useApiResource (retries while the API wakes up)
│   └── src/lib/            Formatting for prices, property types and images
└── server/                 REST API (Express 5 + TypeScript)
    ├── src/routes/         One router per resource: auth, properties, favorites, sales...
    ├── src/middleware/     JWT sign/verify and role checks
    ├── src/controllers/    Admin and user handlers
    ├── prisma/             Schema, migrations and demo seed data
    └── dist/               Compiled output that Render runs
docs/images/                Screenshots used in this README
.github/workflows/          Daily keep-alive check for the demo
```

## Run it locally

Requirements: Node.js 18+, pnpm and a PostgreSQL database.

```bash
git clone https://github.com/CristopherB14/insitu-real-estate.git
cd insitu-real-estate
pnpm install

# Backend
cd apps/server
echo 'DATABASE_URL="postgresql://user:password@localhost:5432/insitu"' > .env
echo "JWT_SECRET=$(openssl rand -hex 32)" >> .env   # at least 32 characters
npx prisma migrate dev
psql "$DATABASE_URL" -f prisma/seed.sql   # optional demo data (public schema locally)
pnpm dev            # http://localhost:5127

# Frontend (in another terminal)
cd apps/web
echo 'VITE_API_URL=http://localhost:5127' > .env.local
pnpm dev
```

## How it runs in production

| Piece | Where | Notes |
| --- | --- | --- |
| Web app | Render static site | Built from `apps/web` on every push to `main` |
| API | Render web service | Runs the compiled `apps/server/dist` |
| Database | Supabase Postgres, own `insitu` schema | Prisma connects with `?schema=insitu`. The schema is not exposed to Supabase's public API and every table has RLS on with no policies |
| Keep-alive | GitHub Actions | A daily call to `GET /health` keeps the free database from pausing |

The API runs on a free instance that sleeps when idle, so the first request after a quiet
period can take up to a minute. The web app says so while it waits and retries on its own.

## Security notes

- Password hashes never leave the database: the Prisma client omits them unless a query asks
  for them explicitly (only login does).
- Login answers the same way for an unknown email and a wrong password.
- Admin-created users get hashed passwords; property writes accept only known fields.
- Public endpoints return published properties and agent names, never emails or roles.

## Next steps

- Agent-level permissions, so agents manage only their own listings and sales.
- Search filters by price, area and location.
- Image uploads to cloud storage.

## Contributing

Issues and pull requests are welcome. If something breaks or you have an idea, open an issue and
tell me what you were trying to do; I read every one.

## License

[MIT](LICENSE)

---

Built by **Cristopher Benítez** · [LinkedIn](https://www.linkedin.com/in/cristopher-benitez) · [GitHub](https://github.com/CristopherB14)

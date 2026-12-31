<h1 align="center">InSitu</h1>
<p align="center"><b>Real-estate listings for agencies.</b><br/>A full-stack platform where agencies publish properties, agents track sales and buyers save favorites.</p>

<p align="center">
  <a href="https://insitu-homepage.onrender.com"><img src="https://img.shields.io/badge/live%20demo-open-F472B6?style=for-the-badge" alt="Live demo" /></a>
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge" alt="React with Vite" />
  <img src="https://img.shields.io/badge/Express-5-111827?style=for-the-badge" alt="Express 5" />
  <img src="https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=for-the-badge" alt="Prisma and PostgreSQL" />
</p>

> The demo runs on a free plan, so the first load can take up to a minute while the server wakes up.

## What it does

- **Listings** for sale or rent, with type (house, apartment, PH, office, lot...), size, rooms, amenities, location and photos.
- **Publication workflow**: each property moves from draft to published to archived.
- **Agencies and agents**: every property belongs to an agency and an agent.
- **Favorites**: registered users save the properties they like.
- **Sales tracking**: agents record each sale with its client, price and date.
- **Admin panel** to manage users and roles, properties and sales.
- **Roles**: `ADMIN`, `AGENT` and `USER`.

## Architecture

```mermaid
flowchart LR
    W[apps/web<br/>React + Vite + Tailwind] -- REST / JSON --> S[apps/server<br/>Express 5 + TypeScript]
    S -- Prisma ORM --> D[(PostgreSQL)]
```

| Part | Stack |
| --- | --- |
| Frontend | React 18, React Router, Axios, Tailwind CSS, Vite |
| Backend | Node.js, Express 5, TypeScript, bcrypt password hashing |
| Data | PostgreSQL with Prisma ORM and migrations |
| Hosting | Render (static site and web service) |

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

| Resource | Endpoints |
| --- | --- |
| Auth | `POST /register`, `POST /login` |
| Properties | list, detail, create, update, delete |
| Agencies | list, detail, create, update, delete |
| Favorites | list, add, remove |
| Clients and sales | list, create, delete |
| Admin | users and roles, properties, sales |

## Run it locally

Requirements: Node.js 18+, pnpm and a PostgreSQL database.

```bash
git clone https://github.com/CristopherB14/insitu-real-estate.git
cd insitu-real-estate
pnpm install

# Backend
cd apps/server
echo 'DATABASE_URL="postgresql://user:password@localhost:5432/insitu"' > .env
npx prisma migrate dev
pnpm dev            # http://localhost:5127

# Frontend (in another terminal)
cd apps/web
echo 'VITE_API_URL=http://localhost:5127' > .env.local
pnpm dev
```

## Next steps

- Token-based authentication (JWT) to protect agent and admin routes on the server.
- Search filters by price, area and location.
- Image uploads to cloud storage.

---

Built by **Cristopher Benítez** · [LinkedIn](https://www.linkedin.com/in/cristopher-benitez) · [GitHub](https://github.com/CristopherB14)

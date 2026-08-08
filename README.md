# bokamosoglen.github.io

**Bokamoso Glen — Full-Stack Developer & UI/UX Designer (Glen Tech)**

My personal portfolio and professional home on the web. Crafted to be fast, accessible and honest about the work — featuring product case studies, career history, an admin panel and a way to get in touch.

## Live site

- https://bokamosoglen.github.io
- https://www.linkedin.com/in/bokamoso-nchabeleng-ab195631a
- https://wa.me/27714662200

## Stack

- **Frontend:** Angular 22 (standalone components, lazy-loaded routes, GitHub Pages)
- **Backend:** Spring Boot 4.1 (REST API + JWT auth) — runs locally during development
- **Database:** PostgreSQL (Supabase), with in-memory H2 fallback for zero-setup local runs
- **Deploy:** GitHub Actions → GitHub Pages

## Projects

| Project | Description |
| --- | --- |
| CollabEdit | Real-time collaborative editing with live cursors, presence and version history |
| SecureShop | Secure e-commerce platform with encrypted checkout and fraud detection |
| DevPulse | Real-time DevOps monitoring dashboard with incident alerts |

## Running locally

```bash
# 1. Frontend
npm install
ng serve            # → http://localhost:4200

# 2. Backend (runs on port 8081, H2 in-memory by default)
cd backend
./mvnw spring-boot:run
```

The frontend automatically falls back to built-in content when the API is unreachable, so the site is fully usable even without the backend running.

### Using Supabase Postgres

Copy `backend/.env.example` to `.env` and set `DB_URL`, `DB_USER`, `DB_PASSWORD` (plus `JWT_SECRET` and the admin credentials), then run the backend. Schema migrations live in `supabase/migrations/`.

### Admin panel

Sign in at `/admin` with the credentials from `ADMIN_USERNAME` / `ADMIN_PASSWORD` (defaults: `admin` / `glenadmin2026` — change them in production). From the dashboard you can add, edit and remove projects, skills, experience and education, and read contact-form messages.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the Angular app and publishes it to GitHub Pages automatically.

## License

© 2026 Bokamoso Glen. All rights reserved.

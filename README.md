# Maruf Ahammed — Software Engineer & Researcher Portfolio

Modern, minimal, formal full-stack personal portfolio website with a SaaS-style Admin Panel (`/admin`) built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **PostgreSQL (Neon Serverless)**, and **Prisma ORM**.

---

## Highlights & Capabilities

* **Refined Bluish-Slate Visual System:** Wide `max-w-7xl` responsive layout (`3 / 2 / 1` compact card grids), subtle dot-grid hero atmosphere, color-coded academic/engineering badges, and an anchored slate-navy footer.
* **SaaS-Style Admin Console (`/admin`):**
  * Fixed dark slate-navy sidebar, slide-over/modal editors, toast notifications, confirmation dialogs, and search/filter bars.
  * **Dual Media Helper:** Paste any external/local URL or upload images & PDFs directly (`/public/uploads/`).
  * **Full Editability & Section Switches:** Manage Profile, Dynamic Social Links (GitHub, LinkedIn, Google Scholar, ORCID, X, YouTube, etc.), Projects, Publications, Experience, Education, Skills, Certifications, Clubs, **Awards & Achievements**, **Blogs / Technical Notes**, and Contact Messages.
  * **Zero-Duplicate Idempotent Sync:** Both CLI seeding and the in-app `"Sync / Upsert Seed Data"` button safely upsert records without creating duplicates.

---

## Quick Start & Setup

### 1. Environment Variables
Configure `.env` based on [`.env.example`](file:///d:/Github/profile/.env.example):

```env
DATABASE_URL="postgresql://neondb_owner:password@ep-example.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
ADMIN_EMAIL="marufahammed496@gmail.com"
ADMIN_PASSWORD="ChangeThisStrongPassword123!"
JWT_SECRET="maruf-ahammed-portfolio-super-secret-jwt-key-2026"
FORMSPREE_ENDPOINT="https://formspree.io/f/xkoeeykd"
```

### 2. Push Schema & Seed Initial Data

```bash
npx prisma db push
npx tsx --env-file=.env prisma/seed.ts
```

### 3. Run Development Server

```bash
npm run dev
```

* **Public Portfolio:** `http://localhost:3000`
* **Admin Console:** `http://localhost:3000/admin`

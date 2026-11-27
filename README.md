# Maruf Ahammed — Developer & Research Portfolio

A full-stack personal portfolio and academic showcase built with Next.js, TypeScript, Tailwind CSS, Prisma, and Neon PostgreSQL, complete with a protected `/admin` dashboard to manage all content without editing code.

- **Latest Version (Next.js Full-Stack):** [marufbytes.vercel.app](https://marufbytes.vercel.app/)
- **First Version (HTML, CSS, Tailwind & JavaScript):** [marufbytes.github.io/Portfolio](https://marufbytes.github.io/Portfolio/)

---

## Background & Evolution

My first portfolio ([marufbytes.github.io/Portfolio](https://marufbytes.github.io/Portfolio/)) was built as a static multi-page website using HTML, CSS, Tailwind CSS (CDN), and vanilla JavaScript. While it worked as a starting point, updating projects, research papers, or resume details meant editing raw HTML across multiple files every time.

This latest version ([marufbytes.vercel.app](https://marufbytes.vercel.app/)) is a complete rebuild using the Next.js App Router and a PostgreSQL database. It introduces a cleaner, formal bluish-slate design system, responsive 3/2/1 card grids, and a built-in Admin Console so new projects, publications, awards, experience, and blog posts can be published directly from the browser.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js (App Router, Server Components, Server Actions) |
| **Language** | TypeScript |
| **Styling & Typography** | Tailwind CSS, Inter & JetBrains Mono (`next/font`), Lucide React |
| **Database & ORM** | Neon Serverless PostgreSQL, Prisma ORM |
| **Authentication** | `bcryptjs`, `jose` (HTTP-only signed JWT cookies) |
| **Contact & Forms** | Next.js Server Actions + Formspree integration |
| **Hosting** | Vercel |

---

## Key Features

### Public Portfolio
- **Home (`/`):** Compact hero section with availability status and portrait, featured projects grid, academic CV-style selected publications, and grouped technical skills.
- **About (`/about`):** Engineering and research focus, Experience and Education timelines, Awards, Certifications, and university club involvement.
- **Projects (`/projects`):** Interactive category filtering (`All`, `Full-Stack`, `Frontend`, `Desktop`) with compact cards, tech stack tags, and Live Demo / GitHub links.
- **Publications (`/publications`):** Structured academic list showing full conference names with acronyms (ICREST, ICECE, ICEI), publication format (`Full Paper` / `Abstract`), status badges (`Accepted`, `Presented`), summaries, and direct PDF links.
- **Blogs (`/blogs`):** Dynamic article routes (`/blogs/[slug]`) that automatically activate when published posts exist and visibility is enabled in settings.
- **Contact (`/contact`):** Direct contact channels with one-click copy, social profile links, and a contact form that stores messages in PostgreSQL and forwards submissions to Formspree.
- **Responsive Design:** Balanced `max-w-7xl` layout with 3-column desktop, 2-column tablet, and 1-column mobile grids, plus a full top navbar from `md` upward and a mobile menu drawer on smaller screens.

### Protected Admin Console (`/admin`)
- **Authentication (`/admin/login`):** Credentials verified server-side against environment variables with `bcryptjs`, issuing an HTTP-only JWT session cookie via `jose`.
- **Dashboard Overview (`/admin`):** Live database counts across all sections and an idempotent seed sync tool.
- **Full CRUD Management:** Create, edit, delete, reorder, feature, and toggle visibility (`isVisible` / `isFeatured`) for:
  - Profile, SEO metadata, CV/portrait links, dynamic social links, and section visibility toggles (`/admin/profile`)
  - Projects (`/admin/projects`)
  - Publications (`/admin/publications`)
  - Experience & Education (`/admin/experience`, `/admin/education`)
  - Skills, Certifications & Clubs (`/admin/skills`)
  - Awards & Achievements (`/admin/awards`)
  - Blog Posts with Draft/Published status (`/admin/blogs`)
  - Contact Messages inbox with Read/Unread tracking and email reply shortcut (`/admin/messages`)
- **Instant Updates:** All mutations run through authenticated Server Actions and call `revalidatePath` so changes go live immediately.

---

## Architecture & Project Structure

```text
profile/
├── prisma/
│   ├── schema.prisma          # PostgreSQL models (Profile, Project, Publication, etc.)
│   └── seed.ts                # Idempotent database seed script
├── public/
│   └── assets/                # Images, logos, CV PDF, and publication PDFs
├── src/ (or root)
│   ├── app/
│   │   ├── actions/           # Authenticated Server Actions & cache revalidation
│   │   ├── api/admin/         # Admin API routes (file uploads, auth helpers)
│   │   ├── admin/             # Protected admin console pages
│   │   ├── about/             # About page
│   │   ├── projects/          # Filterable projects page
│   │   ├── publications/      # Publications page
│   │   ├── blogs/             # Dynamic blog listing & post pages
│   │   ├── contact/           # Contact page
│   │   ├── globals.css        # Theme variables and global styles
│   │   ├── layout.tsx         # Root layout, fonts, and metadata
│   │   └── page.tsx           # Home page
│   ├── components/            # Navbar, Footer, ProjectCard, AdminShell, AdminUI
│   └── lib/                   # Prisma client, JWT auth, data queries, fallback data
└── .env.example               # Required environment variables template
```

### Database Models
Defined in `prisma/schema.prisma`: `Profile`, `Project`, `Publication`, `Experience`, `Education`, `SkillCategory`, `Certification`, `Club`, `Award`, `BlogPost`, and `ContactMessage`. A resilient fallback data layer (`lib/fallback-data.ts`) ensures the public site can still render gracefully if the database is temporarily unreachable.

---

## Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/marufbytes/profile.git](https://github.com/marufbytes/profile.git)
cd profile
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your credentials:

```env
DATABASE_URL="postgresql://user:password@your-neon-host/neondb?sslmode=require"
ADMIN_EMAIL="your-admin-email@example.com"
ADMIN_PASSWORD="your-secure-password"
JWT_SECRET="your-long-random-secret-key"
FORMSPREE_ENDPOINT="[https://formspree.io/f/your-form-id](https://formspree.io/f/your-form-id)"
```

### 4. Push the database schema and seed initial data
```bash
npx prisma db push
npx tsx --env-file=.env prisma/seed.ts
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio, or [http://localhost:3000/admin](http://localhost:3000/admin) to sign in to the Admin Console.

---

## Deployment (Vercel)

1. Push the repository to GitHub (make sure `.env` is listed in `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com).
3. Add all variables from `.env` under **Project Settings -> Environment Variables** (without surrounding quotes).
4. Deploy. Future pushes to `main` redeploy automatically.

---

## Contact

- **Author:** Maruf Ahammed
- **Live Portfolio:** [marufbytes.vercel.app](https://marufbytes.vercel.app/)
- **Legacy Portfolio (v1):** [marufbytes.github.io/Portfolio](https://marufbytes.github.io/Portfolio/)
- **GitHub:** [github.com/marufbytes](https://github.com/marufbytes)
- **LinkedIn:** [linkedin.com/in/marufbytes](https://www.linkedin.com/in/marufbytes/)
- **Email:** marufahammed496@gmail.com

# Gym Website

A modern marketing website for a gym — hero, facilities, membership plans,
coaches, gallery, reviews, locations, and a lead-capture form.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and
TypeScript.

The lead/contact form:
- inquiries **Neon Postgres** me save karta hai, aur
- owner ko **email notification** bhejta hai (Brevo ke through).

Dono optional hain — bina keys ke bhi site deploy aur chalegi.

---

## ✨ Features

- Dark, bold gym-poster design with scroll animations
- Sections: Hero, About, Facilities, Membership plans, Coaches, Gallery,
  reviews, locations, and a lead-capture form
- **Lead form** → validation (Zod) + honeypot spam protection + email + DB save
- SEO: metadata, Open Graph, `LocalBusiness` structured data, sitemap & robots
- Fully responsive, accessible, fast (mostly static)

---

## 🚀 Local development

> Requires **Node 20+** (Node 22 recommended — see `.nvmrc`).

```bash
nvm use            # picks up .nvmrc (22.22.3)
npm install
cp .env.example .env.local   # optional: fill in Brevo / Neon keys
npm run dev
```

Open http://localhost:3000

Bina `.env.local` ke bhi form kaam karega — submissions terminal console pe
log honge (email/DB skip ho jayega).

---

## ⚙️ Editing content

Saara content ek jagah hai: **[`src/lib/site.ts`](src/lib/site.ts)**
— prices, phone numbers, locations, plans, trainers, reviews sab yahin se
change karo. Photos aane par `Gallery.tsx` ke placeholder tiles ko
`<Image>` se replace kar dena (`public/gallery/` me daalke).

---

## 📧 Email notifications (Brevo)

1. Sign up at [brevo.com](https://www.brevo.com) (free: 300 emails/day).
2. **SMTP & API → API Keys** se key banao → set `BREVO_API_KEY`.
3. **Settings → Senders** me apna sender email verify karo → set
   `NOTIFY_FROM_EMAIL` (verified sender).
4. Set `NOTIFY_TO` — leads kis inbox pe aaye.

## 🗄️ Database (Neon Postgres)

1. Create a project at [neon.tech](https://neon.tech) — ya Vercel dashboard me
   **Storage → Neon** se add karo (env var auto-inject ho jayega).
2. Set `DATABASE_URL` (pooled connection string).
3. `inquiries` table pehli submission pe apne aap ban jaati hai.

---

## ▲ Deploy to Vercel

```bash
npm i -g vercel      # if not installed
vercel               # link + preview deploy
vercel --prod        # production deploy
```

Ya **push to GitHub → Vercel dashboard me "Import Project"** — zero config,
auto-detect Next.js.

Deploy ke baad Vercel dashboard → **Settings → Environment Variables** me ye add karo:

| Variable            | Required? | Notes                                   |
| ------------------- | --------- | --------------------------------------- |
| `BREVO_API_KEY`     | optional  | email notifications ke liye             |
| `NOTIFY_TO`         | optional  | leads kahan aaye                        |
| `NOTIFY_FROM_EMAIL` | optional  | Brevo verified sender                   |
| `NOTIFY_FROM_NAME`  | optional  | sender display name                     |
| `DATABASE_URL`      | optional  | Neon — inquiries save karne ke liye     |

---

## 📂 Project structure

```
src/
  app/
    layout.tsx          # fonts, SEO metadata
    page.tsx            # assembles all sections + JSON-LD
    api/contact/route.ts# lead form handler (validate -> save -> email)
    robots.ts, sitemap.ts
  components/            # Navbar, Hero, About, Facilities, Plans, ...
  lib/
    site.ts             # <- all content lives here
    db.ts               # Neon helper (graceful if no DATABASE_URL)
    email.ts            # Brevo helper (graceful if no BREVO_API_KEY)
```

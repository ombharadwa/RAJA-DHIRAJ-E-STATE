# Raja Dhiraj E-State — V2

The site has been rebuilt as a full Next.js application with a database-backed
property catalogue, a lead-capture API, and an admin console.

The original single-file site is preserved at [`index.html`](./index.html) as a
static reference/fallback. It is not served by the Next.js app.

## Stack

| Concern    | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router, React 19, Turbopack)        |
| Language   | TypeScript 5.9 (strict)                             |
| Styling    | Tailwind CSS 4 (CSS-first `@theme` tokens)          |
| Database   | PostgreSQL via Prisma 7 + `@prisma/adapter-pg`      |
| Icons      | lucide-react                                        |
| Fonts      | `next/font/google` (Cinzel, Cinzel Decorative, Inter, Cormorant Garamond) |
| Lint       | ESLint 9 flat config (`eslint-config-next`)         |

No map integration is included by design.

## Getting started

```bash
npm install
cp .env.example .env      # then edit the values
npm run db:push           # create tables from prisma/schema.prisma
npm run db:seed           # load the seven starter listings
npm run dev               # http://localhost:3000
```

### Environment variables

| Variable         | Purpose                                                        |
| ---------------- | -------------------------------------------------------------- |
| `DATABASE_URL`   | PostgreSQL connection string used by Prisma and the pg adapter. |
| `ADMIN_PASSWORD` | Password for `/admin/login`. **Change this before deploying.**  |

`ADMIN_PASSWORD` has no default — if it is unset, admin login always fails.

### Scripts

| Script               | Description                                   |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Development server with hot reload.           |
| `npm run build`      | `prisma generate` + production build.         |
| `npm start`          | Serve the production build.                   |
| `npm run lint`       | ESLint over the whole project.                |
| `npm run typecheck`  | `tsc --noEmit`.                               |
| `npm run db:push`    | Sync the schema to the database (no history). |
| `npm run db:migrate` | Create a versioned migration.                 |
| `npm run db:seed`    | Run `prisma/seed.ts`.                         |
| `npm run db:studio`  | Open Prisma Studio.                           |

## Routes

### Public

| Route                | Description                                                         |
| -------------------- | ------------------------------------------------------------------- |
| `/`                  | Home page: hero, about, services, regions, process, trust, contact. |
| `/properties`        | Catalogue with `?category=` and `?region=` filters.                 |
| `/properties/[slug]` | Listing detail with a sticky enquiry sidebar.                       |

### Admin

| Route               | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `/admin/login`      | Password login (sets an httpOnly `rd_admin` cookie). |
| `/admin/properties` | Create, edit, publish/unpublish, and delete listings.|
| `/admin/enquiries`  | Review leads, change status, open WhatsApp.          |

Everything under `/admin` except the login page is guarded server-side and
redirects to `/admin/login` when the cookie is missing or invalid.

The public site footer carries a discreet **Admin Login** link, so staff can
reach the console without bookmarking the URL. The login page links back to the
website. The link is a plain navigation entry — it grants no access on its own,
and `/admin/login` is marked `noindex, nofollow`.

### API

| Endpoint                          | Methods          | Auth |
| --------------------------------- | ---------------- | ---- |
| `/api/enquiries`                  | `POST`           | —    |
| `/api/admin/session`              | `POST`, `DELETE` | —    |
| `/api/admin/properties`           | `GET`, `POST`    | yes  |
| `/api/admin/properties/[id]`      | `PATCH`, `DELETE`| yes  |
| `/api/admin/properties/import`    | `POST`           | yes  |
| `/api/admin/properties/template`  | `GET`            | yes  |
| `/api/admin/enquiries/[id]`       | `PATCH`          | yes  |

`POST /api/enquiries` validates the payload (10–15 digit phone, email format,
category whitelist) and returns `422` with field errors on failure. Submissions
from a listing page are linked to that property and tagged
`source: "property-page"`.

## Bulk import from Excel

`/admin/properties` → **Import Excel** lets you load many listings at once.

1. **Download template** — an .xlsx with the exact header row, a filled example
   and a hint line per column.
2. **Upload the filled sheet** — the file is validated first and shown as a
   preview table. Nothing is written until you confirm.
3. **Import** — valid rows are upserted, keyed on slug.

Behaviour worth knowing:

- **Matched on slug**, so re-uploading a corrected sheet updates existing
  listings instead of creating duplicates. The preview labels each row
  `Create` or `Update`.
- **Bad rows are skipped, not fatal.** Every rejected row is reported with its
  spreadsheet row number and the reason; the rest still import.
- **Same validation as the admin form.** Rows go through `parsePropertyInput`,
  so an imported listing can never be in a state the manual form would reject.
- **Header matching is forgiving.** `Survey No.`, `survey no` and `Survey Number`
  all map to the same field; unknown columns are listed as ignored.
- **Limits:** .xlsx only, 5 MB, 500 rows per file.

The column list lives in [lib/property-import.ts](./lib/property-import.ts) and
drives the template, the parser and the help text, so they cannot drift apart.

## Design system

All visual decisions live in [`app/globals.css`](./app/globals.css) as Tailwind 4
`@theme` tokens plus a small set of `@utility` primitives. Components compose
those primitives instead of repeating long class strings, so a token change
cascades across the whole site.

### Colour tokens

| Token          | Value                    | Use                                  |
| -------------- | ------------------------ | ------------------------------------ |
| `ink`          | `#08070a`                | Page background                      |
| `ink-2`        | `#0c0a0f`                | Alternating section background       |
| `ink-3`        | `#110e15`                | Raised band                          |
| `panel`        | `#16131b`                | Card surface                         |
| `panel-2`      | `#1d1924`                | Card surface, hovered                |
| `gold-deep`    | `#8a6a24`                | Deep accent, gradients               |
| `gold`         | `#cda03e`                | Primary accent                       |
| `gold-light`   | `#f0d78c`                | Accent highlight                     |
| `gold-pale`    | `#f8ecc4`                | Accent text on dark                  |
| `ivory`        | `#f4efe2`                | Primary text                         |
| `ivory-dim`    | `#cfc7b4`                | Secondary text                       |
| `ivory-mute`   | `#948d7e`                | Tertiary text, labels                |
| `maroon`       | `#7d1f22`                | Category accent                      |
| `peacock`      | `#1d5f47`                | Category accent                      |
| `line`         | `rgba(205,160,62,.22)`   | Default border                       |
| `line-strong`  | `rgba(205,160,62,.45)`   | Emphasised border                    |
| `line-soft`    | `rgba(244,239,226,.07)`  | Hairline dividers                    |

Shadows: `lift`, `gold`, `inset-top`. Easing: `ease-out-expo`.

### Utilities

| Utility        | Purpose                                                     |
| -------------- | ----------------------------------------------------------- |
| `wrap`         | 1200px content column with fluid gutters                    |
| `wrap-wide`    | 1400px variant                                              |
| `eyebrow`      | Small uppercase gold label                                  |
| `eyebrow-rule` | `eyebrow` with a leading gold rule                          |
| `display-xl`   | Hero headline scale (`clamp(2rem, 5.2vw, 3.6rem)`)          |
| `display-lg`   | Section/page headline scale                                 |
| `lede`         | Intro paragraph                                             |
| `gold-text`    | Gradient-clipped gold text                                  |
| `card`         | Panel surface + border + radius                             |
| `card-gold`    | `card` with a gold-tinted border and glow                   |
| `hairline`     | 1px `line-soft` divider                                     |
| `btn-gold`     | Primary button                                              |
| `btn-outline`  | Secondary button                                            |
| `chip`         | Pill for regions, highlights, filters                       |

### Layout primitives

[`components/section.tsx`](./components/section.tsx) exports `Section` (shared
vertical rhythm and `scroll-mt`) and `SectionHeading` (eyebrow / title / body,
centred or left-aligned). New page sections should use these rather than
hand-rolled spacing.

The header and footer are separate components —
[`components/site-header.tsx`](./components/site-header.tsx) (client component:
scroll-aware backdrop, active-link underline, mobile drawer with scroll-lock and
Escape handling) and [`components/site-footer.tsx`](./components/site-footer.tsx)
(four-column footer with the discreet admin link).

## Deployment

The app is deployed on Vercel and auto-deploys from `main` on
[`ombharadwa/RAJA-DHIRAJ-E-STATE`](https://github.com/ombharadwa/RAJA-DHIRAJ-E-STATE).

- **Production URL:** https://raja-dhiraj-estate.vercel.app
- **Database:** Neon Postgres, provisioned through the Vercel Marketplace and
  connected to the project as `DATABASE_URL` / `DATABASE_URL_UNPOOLED`.

### Environment variables

| Variable                     | Environments             | Notes                                        |
| ---------------------------- | ------------------------ | -------------------------------------------- |
| `DATABASE_URL`               | all                      | Injected by the Neon integration.            |
| `ADMIN_PASSWORD`             | production, preview, dev | Stored as a Vercel secret.                    |
| `NEXT_PUBLIC_SITE_URL`       | production               | Used for absolute URLs in metadata.           |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`| production               | Digits only, with country code.               |

### First-time database setup

The build never touches the database, so the schema has to be pushed once by
hand. Pull the production connection string, then push and seed:

```bash
vercel env pull .env.production.local --environment production
# export DATABASE_URL from that file, then:
npx prisma db push
npx prisma db seed
```

`prisma db push` is used rather than `migrate deploy` because the project has no
migration history yet. Once migrations exist, switch to `prisma migrate deploy`.

### Notes on the build

`prisma generate` and `next build` both run without a reachable database:

- `prisma.config.ts` reads `process.env.DATABASE_URL` directly instead of
  Prisma's `env()` helper, which throws when the variable is missing.
- `lib/prisma.ts` creates the client on first use behind a `Proxy`, so importing
  a route module during page-data collection does not open a connection.

A missing `DATABASE_URL` therefore surfaces as a runtime error on the pages that
need data, not as a failed build.

## Data model

`prisma/schema.prisma` defines:

- **Property** — `title`, `slug` (unique), `category`, `region`, `district`,
  `location`, `village`, `surveyNo`, `fpNo`, `zone`, `roadWidth`, `tpScheme`,
  `areaValue`, `areaUnit`, `priceLabel`, `description`, `highlights[]`,
  `status`, `featured`, `publishedAt`, timestamps.
- **Enquiry** — `name`, `phone`, `email`, `message`, `source`, `status`,
  optional `propertyId` relation, timestamps.

Enums: `PropertyCategory`, `PropertyStatus`, `EnquiryStatus`.

Slugs are generated from the title on create and are **stable on update** — an
edit only changes the slug when a new one is supplied explicitly, so published
URLs never break.

## Project layout

```
app/
  (site)/            public pages (shared header/footer layout)
  admin/             login + guarded dashboard route group
  api/               route handlers
components/          client and server UI components
  site-header.tsx    sticky header + mobile drawer
  site-footer.tsx    footer with admin link
  section.tsx        Section / SectionHeading layout primitives
  property-card.tsx  catalogue card
  property-manager.tsx / property-import.tsx / enquiry-table.tsx  admin UI
lib/
  prisma.ts          PrismaClient singleton with the pg driver adapter
  site.ts            all site copy, categories, regions, WhatsApp helper
  validation.ts      enquiry payload parsing
  property-input.ts  property payload parsing + slugify
  property-import.ts        import column definitions (template + parser)
  property-import-parse.ts  .xlsx → validated property rows
  property-template.ts      builds the downloadable .xlsx template
  auth.ts            admin cookie helpers
  generated/prisma/  generated client (gitignored)
prisma/
  schema.prisma
  seed.ts
```

## Notes

- Prisma 7 requires ESM (`"type": "module"`), the `prisma-client` generator with
  an explicit `output`, and a driver adapter. The datasource URL lives in
  `prisma.config.ts`, not in `schema.prisma`.
- The home page wraps its featured-listing query in a `try/catch`, so the site
  still renders if the database is unreachable.
- The admin cookie's `secure` flag is derived from the request protocol, so
  login works over plain HTTP in local development.
- Spreadsheet parsing uses `read-excel-file` and template generation uses
  `write-excel-file`. Both are maintained and dependency-light; `exceljs` was
  rejected because it is unmaintained and pulls in five advisories.
- Listings are text-only: the schema has no image field and `public/` holds only
  the logo, so cards and detail pages are designed to work without photography.
- `public/raj-adhiraj-logo.png` is ~1.4 MB and is served as-is; resizing it is a
  worthwhile follow-up before production.

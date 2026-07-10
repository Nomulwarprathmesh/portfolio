# prathmesh.dev — Full Project Audit Report (Next.js + TypeScript + Tailwind)

> This report is based on the current repo contents discovered via tool reads/searches (no placeholders, no guessing where actual file contents were available).

---

## 1. Design tokens

### 1.1 `tailwind.config.*`
- `frontend/tailwind.config.ts` **not found**
- `frontend/tailwind.config.js` **not found**

### 1.2 `globals.css`
**File:** `frontend/app/globals.css`

```css
@import "tailwindcss";

:root {
  --background: #fef3c7;
  --foreground: #1a1a1a;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  min-height: 100%;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

main {
  background: transparent;
}

@layer components {
  /* Shared page background applied once on the root body in app/layout.tsx. */
  .hero-bg {
    background-repeat: no-repeat;
    background-size: cover;
    background-color: #FAEDCD;
    background-image:
      radial-gradient(
        circle at 8% 18%,
        rgba(212, 117, 90, 0.22) 0%,
        rgba(212, 117, 90, 0.08) 25%,
        rgba(212, 117, 90, 0) 60%
      ),
      radial-gradient(
        circle at 92% 55%,
        rgba(16, 185, 129, 0.18) 0%,
        rgba(16, 185, 129, 0.08) 28%,
        rgba(16, 185, 129, 0) 62%
      ),
      radial-gradient(
        ellipse at 50% -10%,
        rgba(255, 255, 255, 0.45) 0%,
        rgba(255, 255, 255, 0.22) 24%,
        rgba(255, 255, 255, 0) 58%
      );
  }

  .floating-card {
    animation: floatY 3.2s ease-in-out infinite;
    transform-origin: center;
  }

  @keyframes floatY {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
}
```

### 1.3 Hex colors used across `.tsx`
Search results show many hex values embedded in Tailwind class strings.

#### Colors found (from grep matches in `.tsx`)
- `#D4755A` — used in multiple components (Hero tag, buttons, cards borders/text)
- `#1A1A1A` — used for headings/text/borders across components
- `#C86549` — used in hover states (buttons)
- `#D9E4D0` — Hero decorative circle
- `#E8AE97` — Hero decorative circle
- `#FAEDCD` — in CSS `hero-bg` background color
- `#F0EFE7` — Contact input background
- `#FFF2ED` — Contact icon background
- `#16a34a` — success message text in Contact
- `#dc2626` — error text in Contact

> Note: The repo contains more hex-like values (including those inside `rgba()`), but the tool search provided the above concrete `#RRGGBB` matches in `.tsx`.

### 1.4 Font families and loading
**File:** `frontend/app/layout.tsx`

- Uses Google Fonts via `next/font/google`:
  - `Geist` → CSS variable `--font-geist-sans`
  - `Geist_Mono` → CSS variable `--font-geist-mono`

**Loaded in layout:**
```ts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
```

**Applied in `<body className=...>` in layout**
```tsx
className={`${geistSans.variable} ${geistMono.variable} antialiased hero-bg min-h-screen`}
```

---

## 2. Layout system

### 2.1 Standard page padding/margin and `max-w`

#### Home (`frontend/app/page.tsx`)
- Root `<main>`: `className="min-h-screen"`
- Section padding handled inside components:
  - **Hero**: `pt-28 pb-20 sm:pb-28 lg:pb-40`
  - Hero grid: `max-w-7xl`, `px-6 pt-16 pb-16 lg:px-8`
  - **Services**: `px-6 py-16` (and larger breakpoints)
  - **Projects**: `px-6 py-24 sm:py-32 lg:py-40 xl:py-24`
  - **Contact**: `px-6 py-16`
  
#### About (`frontend/app/about/page.tsx`)
- Root `<main>`: `className="min-h-screen px-6 py-16 sm:py-20"`
- Container: `max-w-4xl`

### 2.2 Standard spacing between sections
Common spacing patterns observed:
- Many cards/sections use `mb-16` for vertical gaps
- Grids typically use `gap-*` values (e.g., `gap-4`, `gap-3`, `gap-6`)
- Buttons commonly use `mt-16` and icon+heading blocks use `mb-14`, `mb-6`

Inconsistencies:
- Some sections use `min-h-screen` internally (e.g., Projects, Contact) while others rely on content height.
- Contact component contains a stray `<br />` before the card wrapper.

### 2.3 Border radius values in use
Observed variants in `.tsx` class strings include:
- `rounded-full`
- `rounded-xl`
- `rounded-2xl`
- `rounded-lg`
- `rounded-[32px]`
- `rounded-[40px]`
- `rounded-[15px]` (via `rounded-xl` patterns) and other arbitrary radii used in Hero/sections

### 2.4 Shadow values in use
Observed in `.tsx` (examples):
- `shadow-sm`
- `shadow-md`
- `shadow-lg`
- `shadow-2xl`
- Arbitrary shadows e.g. `shadow-[0_25px_50px_rgba(...)]`

---

## 3. Component inventory (under `frontend/app/components`)

### List of component files
- `frontend/app/components/Hero/Hero.tsx` — Hero section with profile image, tag, heading, paragraph, and CTA.
- `frontend/app/components/Contact.tsx` — Contact form UI (controlled inputs + inline validation state).
- `frontend/app/components/Navbar.tsx` — Navbar with desktop links + mobile menu; returns `null` on `/about` route.
- `frontend/app/components/Projects.tsx` — Projects/Build log introduction section.
- `frontend/app/components/services.tsx` — Services intro + service cards grid.
- `frontend/app/components/SocialSidebar.tsx` — Fixed vertical social icons with tooltips (LinkedIn, GitHub, Instagram, WhatsApp, Email).
- `frontend/app/components/Logo.tsx` — Logo rendering.

### UI patterns per component
- **Glassmorphism/backdrop blur**:
  - `Hero` uses rounded container with shadow/overflow; no explicit `backdrop-blur-*` on main image container, but overall theme uses glassy backgrounds in other components.
  - `About` uses glass cards: `bg-white/50` + `backdrop-blur-md`.
  - `Contact` uses `bg-white/60` + `backdrop-blur-[20px]`.
  - `Services` cards use `bg-white/50` + `shadow[...]` + `backdrop-blur-[20px]`.
  - `SocialSidebar` uses `bg-white/70` + `backdrop-blur-sm`.
- **Hover states**:
  - Many cards/buttons use `transition-all duration-300 hover:...`.
- **Entrance/scroll animations**:
  - `AboutPage` has IntersectionObserver-driven skill bar animation.
  - No Framer Motion usage detected in the current file set.

### Inconsistencies flagged
- Different components implement “glass” via different styles (e.g., different `backdrop-blur-*`, different arbitrary shadow mixes).
- `Contact.tsx` includes a `<br />` directly inside the main card flow, which may create inconsistent spacing vs other pages.

---

## 4. Page inventory (routes under `/app`)

### Route list
- `frontend/app/page.tsx` → `/` (Home)
  - Renders: `Hero`, `Services`, `Projects`, `Contact`
- `frontend/app/about/page.tsx` → `/about`
  - Renders: About Me sections (About, Skills, Expertise, Education, Experience, Projects, Certifications)
- `frontend/app/api/projects/route.ts` → `/api/projects`
  - `GET`: returns projects via Prisma
  - `POST`: creates project via Prisma

### `main` layout padding/px
- Home: `<main className="min-h-screen">` (no page-level padding; spacing inside components)
- About: `<main className="min-h-screen px-6 py-16 sm:py-20">`

### Navbar behavior
- `Navbar` returns `null` when `pathname === "/about"`.

---

## 5. Dependencies
**File:** `frontend/package.json`

```json
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@prisma/adapter-pg": "^7.8.0",
    "@prisma/client": "^7.8.0",
    "lucide-react": "^1.23.0",
    "next": "16.2.9",
    "pg": "^8.22.0",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "react-icons": "^5.7.0",
    "resend": "^6.17.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.9",
    "prisma": "^7.8.0",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

---

## 6. Screenshots
Not generated automatically in this environment.

---

## Notes / Gaps (where repo data was unavailable)
- `frontend/tailwind.config.ts` / `frontend/tailwind.config.js` are missing, so Tailwind token extensions (colors/fonts/spacing customizations) could not be extracted.
- `frontend/app/api/contact/route.ts` was not found during reads; contact page appears to use a frontend-only form state (no API endpoint confirmed).


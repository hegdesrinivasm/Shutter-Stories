# Shutter Stories — Project Outline
*Photography Corner | VCET Annual Magazine*

---

## Context

**What is Shutter Stories?**
Shutter Stories is the official photography corner of the VCET Annual Magazine. It is a platform that celebrates student photography by giving every submission a public home — whether or not it makes it into the printed magazine.

**What problem does it solve?**
The annual magazine has limited space. Not every good photo can be featured in print. Shutter Stories ensures that no valid submission is left unseen — the website acts as a living digital gallery that complements the magazine, not just duplicates it.

**Who is it for?**
- Students of VCET who submit photos
- The college community who want to browse submissions
- Future students and alumni who want to look back at past editions

**What makes it special?**
- It grows every year — each edition adds a new layer to a permanent archive
- Featured photos (in the magazine) and all submissions coexist in one place
- It is community-owned, student-run, and built to last

---

## Technical Specifications

| Piece | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | File-based routing maps cleanly to the year/edition structure; great performance out of the box |
| Language | TypeScript | Type safety; better for a project meant to be maintained over years by different people |
| Styling | Tailwind CSS | Fast to build, easy to keep consistent across pages |
| Image Hosting | Cloudinary | Purpose-built for image delivery; free 25GB tier; auto-optimization; clean permanent URLs |
| Metadata Storage | JSON files per edition | Simple, no database needed; human-readable; easy to hand off to future maintainers |
| Deployment | Vercel | Free tier; native Next.js support; zero-config deployment |
| Package Manager | pnpm | Faster and more efficient than npm |

**Environment Variables Required:**
```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## Directory Structure

```
shutter-stories/
├── public/
│   └── og-image.png                  # Open Graph image for social sharing
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout — fonts, metadata, navbar, footer
│   │   ├── page.tsx                  # Home page
│   │   ├── about/
│   │   │   └── page.tsx              # About page
│   │   └── gallery/
│   │       └── [year]/
│   │           ├── page.tsx          # All submissions for that year
│   │           └── featured/
│   │               └── page.tsx      # Featured photos for that year
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── gallery/
│   │   │   ├── PhotoGrid.tsx         # Masonry grid component
│   │   │   ├── PhotoCard.tsx         # Individual photo card
│   │   │   └── PhotoLightbox.tsx     # Full-screen photo viewer
│   │   ├── home/
│   │   │   ├── Hero.tsx              # Full-width hero with latest featured photo
│   │   │   ├── LatestEdition.tsx     # Preview strip of latest edition
│   │   │   └── EditionCards.tsx      # Cards linking to past editions
│   │   └── ui/
│   │       ├── Badge.tsx             # "Featured" / "In Magazine" badge
│   │       ├── FilterBar.tsx         # Branch/theme filter for gallery
│   │       └── YearSwitcher.tsx      # Navigation between editions
│   │
│   ├── data/
│   │   ├── 2025-26.json              # Metadata for all 2025-26 submissions
│   │   └── 2026-27.json              # Next year's data (added when ready)
│   │
│   ├── lib/
│   │   ├── cloudinary.ts             # Cloudinary config and helper functions
│   │   ├── getPhotos.ts              # Fetches and merges photo data + Cloudinary URLs
│   │   └── types.ts                  # TypeScript types (Photo, Edition, etc.)
│   │
│   └── styles/
│       └── globals.css               # Global styles, CSS variables, font imports
│
├── .env.local                        # Environment variables (never commit this)
├── .gitignore
├── next.config.ts                    # Next.js config — Cloudinary domain allowlist
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Data Structure

Each edition's metadata lives in a single JSON file under `src/data/`. Here's the shape:

```json
// src/data/2025-26.json
{
  "edition": "2025-26",
  "theme": "Campus Life",
  "submissions": [
    {
      "id": "001",
      "photographer": "Srinivas",
      "branch": "AI & ML",
      "year": "3rd Year",
      "caption": "Golden hour through the college corridor.",
      "cloudinaryId": "shutter-stories/2025-26/001",
      "featured": true
    },
    {
      "id": "002",
      "photographer": "Ananya Rao",
      "branch": "CSE",
      "year": "2nd Year",
      "caption": "The notice board, five minutes before results.",
      "cloudinaryId": "shutter-stories/2025-26/002",
      "featured": false
    }
  ]
}
```

The `cloudinaryId` field maps directly to the image path on Cloudinary. The `featured` boolean is what separates magazine photos from the rest.

---

## Plan

### Phase 1 — Setup & Configuration
- [ ] Initialise Next.js 14 project with TypeScript and Tailwind via `pnpm create next-app`
- [ ] Set up Cloudinary account and create a folder structure matching `shutter-stories/[year]/`
- [ ] Add environment variables
- [ ] Configure `next.config.ts` to allow Cloudinary image domains
- [ ] Set up `src/lib/cloudinary.ts` with helper functions for building image URLs

### Phase 2 — Data Layer
- [ ] Define TypeScript types in `src/lib/types.ts` — `Photo`, `Edition`, `Submission`
- [ ] Create `src/data/2025-26.json` with all submission metadata
- [ ] Build `src/lib/getPhotos.ts` — reads the JSON, attaches Cloudinary URLs, returns typed data
- [ ] Upload all valid photos to Cloudinary under the correct folder structure

### Phase 3 — Core Components
- [ ] Build `PhotoCard.tsx` — photo, photographer name, branch, caption, featured badge
- [ ] Build `PhotoGrid.tsx` — masonry layout using CSS columns or a library like `react-masonry-css`
- [ ] Build `PhotoLightbox.tsx` — full-screen viewer with keyboard navigation
- [ ] Build `FilterBar.tsx` — filter by branch and featured status
- [ ] Build `Navbar.tsx` and `Footer.tsx`

### Phase 4 — Pages
- [ ] **Home** (`/`) — Hero with latest featured photo, edition preview strip, past edition cards
- [ ] **All Submissions** (`/gallery/[year]`) — Full masonry grid with filter bar
- [ ] **Featured** (`/gallery/[year]/featured`) — Curated grid, magazine-quality presentation
- [ ] **About** (`/about`) — What Shutter Stories is, how selection works, the team

### Phase 5 — Polish & Performance
- [ ] Add `next/image` with Cloudinary loader for optimized image delivery
- [ ] Add page transitions and photo fade-in animations
- [ ] Add Open Graph metadata for social sharing
- [ ] Mobile responsiveness pass across all pages
- [ ] Add a QR code generator for the magazine (points to that year's gallery URL)

### Phase 6 — Deployment
- [ ] Push to GitHub
- [ ] Connect repository to Vercel
- [ ] Add environment variables in Vercel dashboard
- [ ] Deploy and verify all pages and images load correctly
- [ ] Share the URL — add it as a QR code inside the magazine

---

## Year-over-Year Maintenance (For Future Teams)

When a new edition comes around, the steps are minimal:

1. Create a new `src/data/[year].json` file with that year's submissions
2. Upload photos to Cloudinary under `shutter-stories/[year]/`
3. Set `featured: true` for magazine picks
4. Push to GitHub — Vercel auto-deploys

No code changes needed. The `[year]` dynamic route handles everything automatically.

---

*Built for VCET. Maintained by the Annual Magazine team.*

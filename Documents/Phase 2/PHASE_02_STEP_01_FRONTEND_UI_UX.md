# Fireworks Manufacturer Website

## Phase 2 — Step 01: Public Frontend Architecture & UI/UX Specification

**Document type:** Phase 2 specification and frontend plan\
**Project status:** Prototyping / Phase 2 Planning\
**Step status:** Drafted\
**Version:** 1.0\
**Last updated:** 2026-12-07

------------------------------------------------------------------------

## 1. Objective

Define the multi-page public frontend architecture and UI/UX system for the Fireworks Manufacturer Website, building on:

1. The requirements and constraints in [PHASE_01_DISCOVERY_AND_REQUIREMENTS.md](../Phase%201/PHASE_01_DISCOVERY_AND_REQUIREMENTS.md) (Sections 4, 5.1, 5.3, and 6).
2. The **Grand & Minimal Editorial Lookbook** design system established in `prototype/` using the `ui-ux-pro-max` skill.

This step focuses strictly on the **public customer-facing frontend**. It introduces no backend, authentication, database, shopping cart, checkout, or online payment functionality.

------------------------------------------------------------------------

## 2. Scope & Constraints

### 2.1 In Scope (Public Frontend)

- Multi-page client-side routing (`/` Home, `/catalogue`, `/category/:slug`, `/products/:slug`, `/safety`, `/about`, `/contact`, and `*` 404 fallback).
- URL-synchronized search and category filtering (`?category=...&q=...`).
- Dedicated Product Detail Pages with breadcrumb navigation, full specifications, optional product-specific safety warnings, related products, and WhatsApp enquiry actions.
- Optional non-commercial **Enquiry Shortlist** allowing visitors to group multiple items into a single pre-filled WhatsApp enquiry message.
- Multi-image product gallery support with fixed aspect ratios and loading skeletons.
- Responsive mobile, tablet, and desktop layouts with `44px+` touch targets and `prefers-reduced-motion` support.

### 2.2 Explicitly Excluded (Per Phase 1 Section 5.3 & 6)

- Shopping cart, quantity pricing, or subtotal calculations.
- Checkout, online payment, or online order placement.
- Customer accounts or login flows.
- Admin dashboard implementation (reserved for a later phase).

------------------------------------------------------------------------

## 3. Design System Tokens (`ui-ux-pro-max`)

The public frontend uses a neutral **Grand & Minimal** palette and editorial serif + geometric sans typography, keeping all brand identifiers and photography replaceable until official manufacturer assets are approved.

### 3.1 Colour Palette

| Role | Token / Hex | Usage |
| :--- | :--- | :--- |
| **Page Background** | `#FAFAF9` | Warm ivory primary canvas |
| **Secondary Surface** | `#F5F4F0` | Linen hero and safety section contrast |
| **Card / Panel Surface** | `#FFFFFF` | Product cards and framed content |
| **Primary Ink** | `#0C0A09` / `#1C1917` | Headlines, primary actions, key specs |
| **Secondary Ink** | `#44403C` / `#57534E` | Body copy, descriptions, subtitles |
| **Muted / Metadata** | `#78716C` / `#A8A29E` | SKUs, labels, hairline borders |
| **Restrained Accent** | `#B48327` | Editorial hairline rules, active tab underlines |
| **Safety Warning** | `amber-50` / `amber-800` | Illustrative safety callouts only |

### 3.2 Typography

- **Display / Headings:** `Cormorant Garamond` (weights 400, 500, 600, 700 + italic) — used for hero headlines, section titles, product names, and editorial numerals.
- **UI / Body:** `Jost` (weights 300, 400, 500, 600) — used for tracked uppercase navigation/labels, body copy, search inputs, and specification tables.

### 3.3 Motion & Accessibility Standards

- Smooth editorial easing (`cubic-bezier(0.22, 1, 0.36, 1)`), 200–350ms durations.
- All animations and smooth scrolling disabled automatically under `prefers-reduced-motion: reduce`.
- Minimum `44px × 44px` interactive touch targets on mobile and tablet viewports.
- Visible keyboard focus rings (`focus-visible:ring-2`) on all links, tabs, buttons, and inputs.
- Zero horizontal page overflow (`max-w-full overflow-x-hidden`).

------------------------------------------------------------------------

## 4. Proposed Sitemap & Page Specifications

### 4.1 Home Page (`/`)

- **Hero Section:** Grand minimal editorial headline, brief manufacturer positioning, primary CTA to `/catalogue`, secondary link to `/safety`, and **Edition Index** summary card.
- **Featured Products Strip:** 3–4 curated products linking directly to `/products/:slug`.
- **Category Showcase Grid:** Architectural cards for each category (`Sparklers`, `Ground Chakkars`, `Flower Pots`, `Sky Shots`, `Sound Crackers`) linking to `/category/:slug`.
- **Safety & Maison Preview:** Concise summary blocks linking to `/safety` and `/about`.

### 4.2 Product Catalogue (`/catalogue`)

- **Search & Filter Bar:** Bottom-bordered live search input (matching name, SKU, packaging, or description) + swipeable mobile / wrapped desktop category tabs.
- **URL State Sync:** Reads and updates `?category=<slug>&q=<query>` so filtered views can be shared or bookmarked.
- **Responsive Grid:** `1` column on mobile, `2` columns on tablet (`sm:`/`md:`), `3` columns on desktop (`lg:`).

### 4.3 Category Listing Pages (`/category/:slug`)

- Dedicated header with category title, description, and item count.
- Breadcrumb navigation (`Home / Catalogue / <Category>`).
- Filtered product grid for that category plus quick navigation to sibling categories.

### 4.4 Product Detail Pages (`/products/:slug`)

- Breadcrumb navigation (`Home / Catalogue / <Category> / <Product>`).
- **Two-Column Editorial Layout (`md:`+):**
  - Left: Primary product image frame + optional secondary thumbnail switcher (studio placeholder until real photography is supplied).
  - Right: Category/SKU label, serif title, full description, hairline-divided specification table (`Packaging`, `Dimensions`, `Effect / Duration`, `Classification`), optional **Product Safety Note** callout, and primary **Enquire via WhatsApp** CTA.
- **Related Products:** Up to 3 items from the same category below the main detail view.

### 4.5 Common Safety Guidelines (`/safety`)

- Clear illustrative-content banner pending manufacturer legal/safety sign-off.
- Numbered (`01`–`06`) editorial grid covering outdoor use, supervision, water/sand readiness, lighting distance, misfire handling, and storage.

### 4.6 About (`/about`) & Contact (`/contact`)

- **About:** Reserved structure for verified manufacturer history, facilities, and quality standards.
- **Contact:** Approved phone, WhatsApp, and factory/office address placeholders with direct enquiry links.

------------------------------------------------------------------------

## 5. Responsive Breakpoints & Verification Checklist

Target viewports for testing: `375px` (mobile), `768px` (tablet), `1024px` (tablet landscape / small laptop), and `1440px` (desktop).

- [ ] No horizontal scrollbar at any target viewport.
- [ ] Mobile dropdown menu animates smoothly and traps no focus when closed.
- [ ] All buttons, links, and category tabs meet `44px` touch target guidelines on touch devices.
- [ ] Product images maintain fixed `4:3` aspect ratio with zero layout shift.
- [ ] `npx tsc --noEmit`, `npm run build`, and `npm run lint` pass with zero errors or warnings.

------------------------------------------------------------------------

## 6. Next Implementation Steps

1. Install `react-router-dom` inside `prototype/` and configure routes for `/`, `/catalogue`, `/category/:slug`, `/products/:slug`, `/safety`, `/about`, `/contact`, and `*`.
2. Add URL slug fields and optional multi-image placeholder arrays to `prototype/src/data/mockProducts.ts`.
3. Extract shared layout shell (`Header` + `Footer` + `Outlet`) and implement the dedicated pages.
4. Verify TypeScript, lint, and production build, then commit and push to GitHub.

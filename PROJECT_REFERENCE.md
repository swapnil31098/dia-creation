# Dia Creation — Website & CMS Technical Reference

> **Brand:** Dia Creation — The Wedding Mall (`દિયા સાડી`)  
> **Location:** Sakar Complex, Panjrapol, Near Ice Factory, Gaurav Path, Kalal Darwaja (Near Ram Sagar Lake), Godhra, Gujarat 389001  
> **Repository Root:** `c:\Project\dia-creation`

---

## 1. Project Structure

```text
dia-creation/
├── index.html                  # Complete single-file storefront (883 lines)
├── README.md                   # Basic project title & tagline
├── PROJECT_REFERENCE.md        # This reference document
└── studio/                     # Sanity Studio v7 headless CMS
    ├── package.json            # sanity ^7.0.0, react ^19.2.4, @sanity/vision ^7.0.0
    ├── sanity.config.ts        # Project ID: b66kelg2, Dataset: production
    ├── sanity.cli.ts           # CLI & autoUpdates config
    ├── schemaTypes/
    │   ├── index.ts            # Exports schemaTypes = [outfit]
    │   └── outfit.ts           # Document schema for Outfits & Collections
    └── dist/                   # Pre-built Sanity Studio static bundle
```

---

## 2. Tech Stack & Architecture

### Frontend (`index.html`)
- **Zero-build single-file HTML/CSS/JS** application, ideal for static hosting (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
- **Styling:** Tailwind CSS via CDN (`https://cdn.tailwindcss.com`) with custom `tailwind.config` theme extensions.
- **Typography (Google Fonts):**
  - `Great Vibes` (`font-script`) — Calligraphic "Dia" wordmark
  - `Cormorant Garamond` (`font-serif`) — Editorial headings & product titles
  - `Plus Jakarta Sans` (`font-sans`) — Body copy, UI controls, buttons
  - `Noto Serif Gujarati` (`font-gujarati`) — Gujarati brand subtitle (`દિયા સાડી`)
- **Icons:** Lucide Icons via `https://unpkg.com/lucide@latest` (`lucide.createIcons()`).
- **Data Fetching:** Native `fetch()` against Sanity's public CDN GROQ API (`apicdn.sanity.io`) with an embedded 6-item `FALLBACK_OUTFITS` array for offline/error resilience.

### Backend / CMS (`studio/`)
- **Sanity Project ID:** `b66kelg2`
- **Dataset:** `production`
- **API Version:** `2024-05-01` (`useCdn: true`)
- **Schema (`outfit`):**
  - `title` (string, required)
  - `sku` (string, required — used as card badge & WhatsApp reference code)
  - `category` (dropdown, required): `Bridal Lehengas`, `Designer Sarees`, `Salwar Suits & Kurtis`, `Engagement Gowns`, `Dress Materials`
  - `image` (image with hotspot, required)
  - `gallery` (array of images with hotspot, optional)
  - `price` (string, default: `'Price on Request'`)
  - `fabric` (string)
  - `description` (text, 3 rows)
  - `badge` (string dropdown, default: `'New Arrival'`): `None`, `New Arrival`, `Bridal Bestseller`, `Heirloom Weave`, `Bestseller`, `Limited Piece`, `Sold Out`
  - `featured` (boolean, default: `false` — pins outfit to top of catalog)

---

## 3. Design System & Theme Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `pure` | `#FFFFFF` | Page background, cards, modals |
| `lavender-50` | `#FAF8FC` | Subtle section & input backgrounds |
| `lavender-100` | `#F3EDF8` | Filter pills, skeletons, hover states |
| `lavender-200` | `#E5D9F0` | Borders for modals & cards |
| `plum` (DEFAULT) | `#4B286D` | Primary brand color, buttons, headings |
| `plum-dark` | `#2E1547` | Announcement bar, hero, consultation section |
| `plum-light` | `#6D3FA0` | Eyebrow labels, category tags, hover accents |
| `plum-accent` | `#8B5CF6` | Configured accent token |
| `gold` (DEFAULT) | `#C59B27` | Brand accent |
| `gold-light` | `#E2C46D` | Highlights on dark plum backgrounds, icon accents |
| `gold-dark` | `#9E7916` | Deep gold token |
| `charcoal` | `#1E1926` | Primary body text |

---

## 4. Website Sections & Functionality

1. **Top Announcement Bar:** Wedding & Festive Season callout with anchor link to `#consultation`.
2. **Sticky Header:**
   - Brand logo attempts to load `./logo.png` and falls back to an inline purple SVG silhouette (`onerror`) + `Dia Creation` / `દિયા સાડી` / `The Wedding Mall` lockup.
   - Desktop navigation: `Collections`, `Why Dia`, `Instagram Lookbook`, `Bridal Trial`, `Visit Showroom`.
   - Phone CTA & WhatsApp CTA (`+91 98751 88590`).
   - Mobile hamburger toggle (`#mobileMenuBtn` / `#mobileMenu`).
3. **Hero Section:**
   - Full-width royal plum editorial banner with Unsplash bridal imagery and gradient overlay.
   - Primary CTAs: `Explore Collections` (`#collections`) and `Inquire on WhatsApp`.
   - Social proof metrics: `4.3 ★` (85+ Google Reviews), `21.9K+` Instagram Community, `100%` Curated Bridal Wear.
4. **Interactive Collection Catalog (`#collections`):**
   - Live category filter pills (`All`, plus the 5 Sanity schema categories).
   - 3-card pulse loading skeleton (`#catalogLoader`) shown during Sanity fetch.
   - GROQ query fetches `*[_type == "outfit" && badge != "Sold Out"] | order(featured desc, _createdAt desc)`.
   - Cards display image (`4/5` aspect ratio), `badge`, `id` (SKU), Quick View hover button, category, title, fabric, price, and per-item `Inquire` WhatsApp link.
   - Bottom banner for out-of-town **WhatsApp Video Shopping**.
5. **Product Quick-View Modal (`#productModal`):**
   - Opens on card image/title click; closes via `×` button, backdrop click, or `Escape` key.
   - Supports multi-image gallery thumbnails when `item.gallery` has extra photos.
   - Displays full description, fabric details, custom tailoring note, WhatsApp inquiry button, and `Book a showroom trial` link.
6. **Why Dia Creation (`#experience`):**
   - 3 feature cards: *Complete Wedding Trousseau*, *Custom Blouse & Fit Tailoring*, *Fresh Weekly Arrivals*.
7. **Instagram Lookbook (`#lookbook`):**
   - 4-column visual grid (`@dia_creation_godhra`) linking to `https://www.instagram.com/dia_creation_godhra/`.
8. **Bridal Consultation & Showroom (`#consultation`, `#visit`):**
   - **Form (`#consultationForm`):** Collects Name, Interest, Preferred Date, and Notes, then opens a pre-formatted `wa.me` message in a new tab.
   - **Showroom Details:** Address, Store Timings (`10:30 AM – 9:00 PM`), Contact number (`+91 98751 88590`), and embedded Google Maps iframe.
9. **Footer & Floating WhatsApp Button:**
   - Auto-updating copyright year (`#year`) and fixed bottom-right `Chat with Store` WhatsApp button.

---

## 5. Applied Improvements & Remaining Notes

### Applied in `index.html`
- **SEO, Social Previews & Favicon:** Added inline SVG favicon, Open Graph (`og:*`) and Twitter card meta tags, and `ClothingStore` JSON-LD structured data for Godhra showroom details.
- **Tailwind v3 Class Fixes:** Updated header spacing utilities (`h-22` → `h-24`, `w-13`/`h-13` → `w-14`/`h-14`).
- **GROQ Query Hardening:** Updated filter to `coalesce(badge, "") != "Sold Out"` and added image fallback handling.
- **XSS & Quote-Safe Rendering:** Added `escapeHtml()`, replaced inline `onclick` handlers with `data-open-modal` and `data-gallery-src` event delegation, and added active `border-plum` ring updates on modal gallery thumbnails.
- **Mobile Menu UX:** Links inside `#mobileMenu` now automatically close the drawer when clicked.

- **Unified Contact Number:** All phone, WhatsApp, and JSON-LD references now use `+91 98751 88590` (`919875188590`).

### Remaining Items to Confirm
1. **Missing `logo.png`:** `index.html` references `./logo.png`, which is not currently in `c:\Project\dia-creation\`. The inline SVG silhouette fallback renders in its place.
2. **Real Photography:** Hero, Lookbook, and `FALLBACK_OUTFITS` currently use Unsplash stock images; replacing them with actual showroom/bridal photography (and Sanity-hosted assets) will boost authenticity.

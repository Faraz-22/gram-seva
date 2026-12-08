# Jan Awaaz Bihar (जन आवाज़ बिहार)

A bilingual (Hindi & English), mobile-first civic grievance reporting and tracking platform designed for low-literacy, low-bandwidth rural and urban citizens in Bihar—supporting both **Gram Panchayat** (rural) and **Nagar Nikay** (urban) administrative hierarchies.

---

## Key Features

- **Bilingual & Extensible i18n (`src/i18n/translations.ts`, `src/context/LanguageContext.tsx`)**
  - Instant Hindi (`hi`) and English (`en`) switching in both the sticky navbar and footer, persisted in `localStorage`.
  - Structured to easily add regional languages (e.g., Bhojpuri, Bengali, Tamil).
- **Accessible, Icon-First UI (`src/components/`)**
  - Earthy high-contrast palette (Leaf Green, Saffron, Deep Blue, Off-White), `48px` minimum tap targets, Noto Sans + Noto Sans Devanagari typography, and PWA manifest (`public/manifest.json`).
  - Sticky navigation with **Gram Panchayat** / **Nagar Nikay** entry points, hero section, 4-step workflow, 14-sector grid, live stats, government schemes/portals links, before/after resolved issues carousel, public notices, FAQ accordion, and helpline/WhatsApp strip.
- **Core Complaint Form (`src/components/ComplaintFormSection.tsx`)**
  - **14 Sectors & Dependent Sub-Issues** (`src/data/sectors.ts`).
  - **Voice-to-Text Input** (`src/hooks/useSpeechRecognition.ts`) using Web Speech API (`hi-IN` / `en-IN`).
  - **Client-Side Image Compression & EXIF GPS Extraction** (`src/utils/imageCompressor.ts`) using HTML5 Canvas (WebP) and `exifr` (up to 5 photos).
  - **Interactive Geo-Tagging** (`src/components/InteractiveMap.tsx`) with Leaflet + OpenStreetMap draggable pin, browser Geolocation API, and manual cascading fallback dropdowns for Bihar LGD units (`src/data/biharHierarchy.ts`).
  - **Offline Draft Auto-Save** (`src/utils/draftStorage.ts`) via `localStorage` with restore prompt.
  - **Urgency Levels, Anonymous Option & OTP Flow** (`Normal` / `Urgent` / `Emergency`, demo OTP `123456`).
- **Routing, Tracking, Notifications & Role Dashboards**
  - **Dual Rural/Urban Routing Engine & Per-State Officer Directory** (`src/data/routingData.ts`) mapping `(sector + sub-issue + rural/urban)` to responsible roles and 4-tier escalation chains (`Ward/Panchayat → Block/ULB → District DM/DDC → Division`).
  - **Live Complaint Tracking** (`src/components/TrackComplaintSection.tsx`) by Complaint ID (e.g., `JAB-2026-10421`) or mobile number, with privacy masking on public views, escalation, star ratings, and reopen support.
  - **Notification Center** (`src/components/NotificationCenter.tsx`) logging simulated SMS and WhatsApp alerts.
  - **Role-Based Dashboards** (`src/app/dashboard/page.tsx`) for **Villager**, **Official**, and **Admin** (all complaints, analytics, live-editable routing table, per-state officer directory with `"to be verified"` status badges, and LGD data viewer).

---

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling & Icons:** Tailwind CSS, Lucide React
- **Maps & Media:** Leaflet (OpenStreetMap), `exifr`, HTML5 Canvas, Web Speech API
- **State Persistence (Demo):** React Context + `localStorage` (`src/context/ComplaintsContext.tsx`)

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the landing page and `http://localhost:3000/dashboard` for the Villager, Official, and Admin dashboards.

### Production Build & Type Check

```bash
npx tsc --noEmit
npm run build
npm start
```

---

## Project Structure

```text
├── public/
│   └── manifest.json
├── src/
│   ├── app/
│   │   ├── dashboard/page.tsx        # Role-based Villager / Official / Admin portal
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Landing page
│   ├── components/
│   │   ├── dashboards/               # VillagerDashboard, OfficialDashboard, AdminDashboard
│   │   ├── ComplaintFormSection.tsx  # Complaint submission with map, photos, voice, drafts
│   │   ├── TrackComplaintSection.tsx # Live complaint lookup & timeline
│   │   ├── InteractiveMap.tsx        # Leaflet OpenStreetMap draggable pin
│   │   ├── NotificationCenter.tsx    # Simulated SMS/WhatsApp alert drawer
│   │   └── ...                       # Navbar, Hero, SectorGrid, SchemesPortals, FAQ, Footer
│   ├── context/
│   │   ├── ComplaintsContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/
│   │   ├── biharHierarchy.ts         # Bihar Rural & Urban LGD sample hierarchy
│   │   ├── routingData.ts            # Routing rules, escalation chains, officer directory
│   │   ├── schemes.ts                # Official portal reference links
│   │   └── sectors.ts                # 14 sectors & dependent sub-issues
│   ├── hooks/
│   │   └── useSpeechRecognition.ts
│   ├── i18n/
│   │   └── translations.ts
│   └── utils/
│       ├── draftStorage.ts
│       └── imageCompressor.ts
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Data, Integrations & Disclaimer

- **External Government Portals:** Official links (`nrega.nic.in`, `jaljeevanmission.gov.in`, `pmayg.nic.in`, `pmgsy.nic.in`, `pmkisan.gov.in`, `egramswaraj.gov.in`, `pgportal.gov.in`, `pmjay.gov.in`) are external reference links only. No official government APIs are assumed.
- **Admin-Managed Directories & Demo Mode:** Officer contacts not sourced from an official open API are marked `to be verified`. OTP verification, SMS/WhatsApp alerts, and complaint storage currently run client-side (`localStorage`) for demonstration; production deployment requires an SMS/OTP gateway, backend database/auth, and official authorization where applicable.
- **Disclaimer:** This is a citizen platform and is not an official government website unless explicitly authorized by the Government of Bihar.

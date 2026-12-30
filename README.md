# SMEOps RO

Toolkit practic de operațiuni pentru IMM-urile din România.

## Problema reală

IMM-urile românești sunt mult în urmă la digitalizare:
- Doar 44% au nivel de bază de intensitate digitală (vs 71% UE)
- ~70% lucrează fără ERP
- Procese în Excel, email, WhatsApp
- Costul soluțiilor enterprise este barieră; lipsa de încredere în soft complex

Cererea de instrumente simple, accesibile, localizate este mare. Oferta de tool-uri ușor de adoptat este mică.

## Soluția

SMEOps: facturare simplă, gestiune clienți, inventar de bază, dashboard clar. 
Fără 100 de funcții inutile. Focus pe ce rezolvă durerea zilnică.

## Monetizare

- Freemium: 5 facturi/lună gratuite
- Plan Pro: 99 RON/lună (nelimitat + inventar + export e-Factura)
- Plan Agenție: 249 RON/lună (multi-user, rapoarte avansate)

## Plan de acțiune (30/60/90)

### 1-30: Validare
1. Vorbește cu 15 antreprenori din retail, servicii, construcții mici (București, Cluj, Timișoara).
2. Landing page + waitlist (Google Form sau acest repo).
3. Identifică cele 3 funcții pe care le cer cel mai mult.

### 31-60: MVP live
1. Deploy pe Vercel + Supabase.
2. Implementează CRUD facturi și clienți.
3. 10 utilizatori beta (gratuit).
4. Feedback săptămânal.

### 61-90: Primele venituri
1. Activează plăți (Stripe sau PayU/Netopia).
2. Export CSV/PDF pentru contabilitate.
3. Marketing: grupuri Facebook de antreprenori, parteneriate cu contabili.
4. Țintă: 50 utilizatori plătiți.

## Stack (KISS + scalabil)

- Next.js 15 App Router + TypeScript
- Tailwind CSS
- Supabase (DB, Auth, Storage) — free tier perfect la start
- Vercel deploy într-un click

## Deploy

```bash
git clone https://github.com/martinuke0/smeops-ro
cd smeops-ro
npm install
cp .env.example .env.local
# completează cheile Supabase
npm run dev
```

Apoi conectează repo-ul la Vercel, setează env vars, deploy.

## Arhitectură

Curată, modulară, extensibilă. Paginile sunt Server Components by default. Adaugă Server Actions pentru mutații. 
Fără over-engineering.

## Următorii pași tehnici

- Schema Supabase: `clients`, `invoices`, `invoice_items`, `products`
- Auth cu Supabase
- Formular factură nouă (React Hook Form + Zod)
- Export PDF (react-pdf sau server-side)
- Integrare e-Factura (API ANAF) pe termen mediu

Practic, util, profitabil. Rezolvă o problemă reală.

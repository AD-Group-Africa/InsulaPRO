# Nelly — Client Data Collection Checklist

Purpose: collect the confirmed information needed to replace all sample data in the InsulaPro prototype.

Status key:

- **CONFIRMED** — data is confirmed and already used in the site.
- **REQUIRED** — data is not confirmed yet. The client must provide it.
- **NOT APPLICABLE** — not needed for this stage, or decided as not applicable.

Do not invent missing information. Leave REQUIRED fields blank until the client confirms them.

Last updated: 2026-12-10 (foundation sprint)

---

## A. Business identity

| Item | Status | Value / notes |
|---|---|---|
| Official business name | REQUIRED | Not yet confirmed. Prototype uses the working name "INSULAPRO". |
| Trading name | REQUIRED | Confirm if different from the official name. |
| Logo | REQUIRED | Provide a logo file (SVG or PNG) and any text-only version. |
| Brand colours | REQUIRED | Provide colour values, or approve the prototype colours (deep forest green / amber). |
| Company description | REQUIRED | Short confirmed description for the About page. No history or claims until confirmed. |
| Business registration details | REQUIRED | Registration number and type, if the client wishes to publish it. |
| Certifications / associations | REQUIRED | Only with supporting documents. Do not publish unverified claims. |

## B. Contact

| Item | Status | Value / notes |
|---|---|---|
| Telephone | REQUIRED | Prototype uses the placeholder `+254 700 000 000`. Replace with the real number. |
| WhatsApp | REQUIRED | Prototype uses the placeholder `254700000000`. Replace with the real number. Confirm it is the same as telephone or different. |
| Email | REQUIRED | Prototype uses `enquiries@insulapro.example.co.ke`. Replace with the real address. |
| Physical address | REQUIRED | Prototype uses "Industrial Area, Nairobi, Kenya (placeholder)". Confirm the real address and whether to publish it. |
| Operating hours | REQUIRED | Prototype hours are placeholders. Confirm real days and times. |

## C. Product catalogue

Status for every field below: **REQUIRED** until the client confirms real data.
The prototype contains 22 sample listings in 9 categories. All prices, specifications,
densities, sizes and availability values are samples only and must be replaced.

Categories in the prototype (confirm against the client's real range):

1. Rockwool / Mineral Wool — REQUIRED
2. Fibreglass Insulation — REQUIRED
3. Ceramic Fibre — REQUIRED
4. Polyurethane Insulation — REQUIRED
5. Polystyrene Insulation — REQUIRED
6. Polyethylene & Rubber Foam — REQUIRED
7. Reflective Foil Insulation — REQUIRED
8. Roofing Insulation — REQUIRED
9. Refractory Materials — REQUIRED

For **every** product, collect:

| Field | Status | Notes |
|---|---|---|
| Product name | REQUIRED | Exact name as sold. |
| Category | REQUIRED | Must match one confirmed category. |
| SKU | REQUIRED | Provide if the client uses SKUs; otherwise mark NOT APPLICABLE. |
| Description | REQUIRED | Short, accurate description. |
| Product image | REQUIRED | Real photo per product. Several prototype listings share placeholder images. |
| Dimensions | REQUIRED | Length, width and coverage as sold. |
| Thickness | REQUIRED | In mm. |
| Density | REQUIRED | In kg/m³ where applicable. |
| Available sizes | REQUIRED | All stocked sizes or thicknesses. |
| Applications | REQUIRED | Confirmed uses for the product. |
| Technical datasheet | REQUIRED | PDF or confirmed key specs (temperature rating, fire performance, thermal conductivity). |
| Price | REQUIRED | Confirm public price or quotation-only (see section D). No sample price may go live. |
| Unit of sale | REQUIRED | Roll, sheet, panel, m², length, job, etc. |
| Availability | REQUIRED | In stock / on order / to confirm, and any lead time. |

Also confirm:

| Item | Status | Notes |
|---|---|---|
| Full product list | REQUIRED | Add, remove or rename prototype listings to match the real range. |
| Featured / popular products | REQUIRED | Which listings appear on the home page. |

## D. Sales operations

| Item | Status | Notes |
|---|---|---|
| Public prices or quotation-only | REQUIRED | Decide per product or per category. The prototype shows sample prices with disclaimers. |
| Minimum order quantities | REQUIRED | Per product or per order, if any. |
| Delivery areas | REQUIRED | Towns / regions served. |
| Delivery charges | REQUIRED | Free above a value, flat rate, or quoted per order. |
| Payment methods | REQUIRED | Cash, bank transfer, M-Pesa, card, credit terms. |
| Installation services | REQUIRED | Offered or not; if offered, areas and booking process. |
| Returns policy | REQUIRED | Short confirmed policy text for the site. |

## E. Website requirements

| Item | Status | Notes |
|---|---|---|
| Customer enquiry preferences | REQUIRED | WhatsApp first, phone, email, or form. Confirm the primary channel. |
| Admin access requirements | REQUIRED | Who updates products and prices, and how often. No admin exists in the prototype. |
| Number of staff managing products | REQUIRED | Names/roles only if the client wants named access later. |
| Domain ownership | REQUIRED | Owned domain name, registrar, and who controls it. Nothing is purchased in this sprint. |
| Hosting preferences | REQUIRED | Provider preference, or "to be decided". Nothing is deployed in this sprint. |
| Email notification destination | REQUIRED | The real inbox that must receive quotation and contact form emails when a backend is added. |
| Form delivery method | REQUIRED | Email backend, WhatsApp only, or both. The prototype prepares a WhatsApp message only. |

## Current confirmed data

CONFIRMED (prototype facts, not client facts):

- Working name: INSULAPRO (placeholder).
- WhatsApp placeholder number: `254700000000` in `src/data/catalogue.ts` (`SITE.whatsapp`).
- All catalogue prices are labelled "Sample price only — not an offer".
- No backend, payments, or deployment exist in this stage.

NOT APPLICABLE for this sprint:

- Payments and M-Pesa setup.
- Backend / email sending.
- Deployment, domain purchase, or hosting setup.

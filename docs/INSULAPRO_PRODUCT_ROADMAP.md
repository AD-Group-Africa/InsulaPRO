# InsulaPro — Product Roadmap

Purpose: list possible future capabilities, their business value, and their build cost.
This document plans only. Nothing here is built in the foundation sprint.

Classifications:

- **MVP essential** — needed for a usable first live site.
- **Phase 2** — valuable soon after launch.
- **Phase 3** — later, once demand is proven.
- **Optional / dependent on client demand** — build only if the client asks and pays for it.

Guiding rule: avoid feature inflation. Each item must earn its place with clear business value.

Prototype today: catalogue of 22 sample listings, 9 categories, search/filter/sort,
product pages, validated quotation and contact forms that prepare a WhatsApp message,
no backend, no payments, no admin.

---

## 1. Product comparison

- **Classification:** Phase 2
- **Business value:** Helps buyers choose between similar materials (for example two blankets with different densities). Reduces wrong-specification enquiries and returns.
- **Complexity:** Medium. Needs a compare selection, a comparison view, and clean spec data for every product. Blocked until real specs are confirmed.

## 2. Advanced material filtering

- **Classification:** Phase 2
- **Business value:** Lets buyers filter by thickness, density, temperature rating and use. Faster path to the right material on large catalogues.
- **Complexity:** Medium. Current category/search/sort filtering exists. New filters need structured spec fields and confirmed values for every product.

## 3. Technical specification downloads

- **Classification:** MVP essential (basic), Phase 2 (full library)
- **Business value:** Engineers and contractors need datasheets before they specify. Downloads build trust and cut repetitive phone questions.
- **Complexity:** Low for a direct PDF link per product. Medium for a managed document library with versions.

## 4. Project-based quotation builder

- **Classification:** MVP essential (simple form exists), Phase 2 (guided builder)
- **Business value:** The core sales path. A guided builder (application → material → size → quantity) produces cleaner enquiries and fewer follow-up calls.
- **Complexity:** Medium. The basic validated form exists. A guided multi-step builder needs confirmed option lists and validation per step.

## 5. Bulk quotation requests

- **Classification:** Phase 3
- **Business value:** Contractors and institutions ordering many items or repeating orders get faster, more accurate quotes.
- **Complexity:** Medium–high. Needs saved item lists, quantity pricing rules, and a reviewed quote workflow on the supplier side.

## 6. Customer enquiry management

- **Classification:** Phase 2 (basic inbox), Phase 3 (full CRM)
- **Business value:** Every enquiry lands in one place with status tracking, so no WhatsApp thread or email is lost. Faster replies win more orders.
- **Complexity:** Medium for a simple inbox (form submissions stored and listed). High for a full CRM with assignment, reminders and history.

## 7. Admin catalogue management

- **Classification:** MVP essential (before real data goes live, in some form)
- **Business value:** The client can update products, prices and images without a developer for every change.
- **Complexity:** Medium–high. Needs login, editing screens, image upload, and safe publishing. A simple interim option is editing one data file, with developer help.

## 8. Stock availability management

- **Classification:** Phase 3
- **Business value:** Shows "in stock / on order" accurately, reducing wasted enquiries and overselling.
- **Complexity:** High. Needs stock data discipline from the supplier, frequent updates, and rules for what the site may promise. Only works if the client maintains stock figures.

## 9. M-Pesa payments

- **Classification:** Optional / dependent on client demand
- **Business value:** Online payment can speed up confirmed orders and deposits. Risky to add before pricing, delivery and returns are settled.
- **Complexity:** High. Needs a Daraja (M-Pesa API) integration, reconciliation, refunds process, and compliance checks. Not in scope until the client confirms demand and payment terms.

## 10. Order tracking

- **Classification:** Phase 3
- **Business value:** Customers see order and delivery status without calling. Useful only once online orders exist.
- **Complexity:** High. Depends on an order system first (item 11 and enquiry management). Do not build before real orders flow through the site.

## 11. Delivery management

- **Classification:** Phase 3
- **Business value:** Delivery areas, charges and scheduling handled consistently. Supports upcountry orders and site deliveries.
- **Complexity:** High. Needs confirmed delivery areas/charges, scheduling rules, and driver/partner coordination. Start with clear published areas and charges (MVP content), automate later.

## 12. Installation service requests

- **Classification:** Optional / dependent on client demand
- **Business value:** If the supplier offers installation, a request option captures higher-value jobs and differentiates from pure material sellers.
- **Complexity:** Medium. Needs confirmed service areas, team capacity rules, and a booking enquiry flow. Do not advertise until the service is confirmed.

## 13. Technical guidance and knowledge centre

- **Classification:** Phase 2
- **Business value:** Short guides (choosing thickness, roof heat fixes, pipe insulation basics) bring search traffic and better-specified enquiries.
- **Complexity:** Low–medium. Mainly writing and publishing accurate content. Must stay within confirmed product knowledge; no invented performance claims.

## 14. Search-engine optimisation

- **Classification:** MVP essential (basics), Phase 2 (content depth)
- **Business value:** Buyers search Google for materials and suppliers in Kenya. Clean URLs, titles, and product data make the site findable.
- **Complexity:** Low for basics (real routes instead of hash routes, meta titles, structured product data). Medium for ongoing content and performance work.

## 15. Analytics and sales reporting

- **Classification:** Phase 2 (basic analytics), Phase 3 (sales reporting)
- **Business value:** See which products get viewed and enquired about, so stock and marketing follow demand. Sales reporting needs real order data first.
- **Complexity:** Low for privacy-friendly page/enquire counts. Medium–high for sales reporting tied to orders and payments.

---

## Summary table

| # | Capability | Classification | Complexity |
|---|---|---|---|
| 1 | Product comparison | Phase 2 | Medium |
| 2 | Advanced material filtering | Phase 2 | Medium |
| 3 | Technical specification downloads | MVP essential (basic) | Low–Medium |
| 4 | Project-based quotation builder | MVP essential (exists), Phase 2 (guided) | Medium |
| 5 | Bulk quotation requests | Phase 3 | Medium–High |
| 6 | Customer enquiry management | Phase 2 (basic) | Medium–High |
| 7 | Admin catalogue management | MVP essential (some form) | Medium–High |
| 8 | Stock availability management | Phase 3 | High |
| 9 | M-Pesa payments | Optional / client demand | High |
| 10 | Order tracking | Phase 3 | High |
| 11 | Delivery management | Phase 3 | High |
| 12 | Installation service requests | Optional / client demand | Medium |
| 13 | Technical guidance / knowledge centre | Phase 2 | Low–Medium |
| 14 | Search-engine optimisation | MVP essential (basics) | Low–Medium |
| 15 | Analytics and sales reporting | Phase 2 (basic) | Low–High |

## Recommended order

1. Confirm client data (checklist in `docs/NELLY_CLIENT_DATA_CHECKLIST.md`).
2. MVP gaps: datasheet links where available, a workable way to update the catalogue, proper SEO routes, and form delivery to the client's email (backend stage, needs approval).
3. Phase 2: advanced filters, comparison, basic enquiry inbox, knowledge centre, basic analytics.
4. Phase 3 and optional items only after real orders and demand are proven.

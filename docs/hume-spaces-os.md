# HUME Spaces Business OS

Open `/admin/os` after signing in to `/admin` with the existing staff credentials. The store admin links to Business OS. The workspace is private and uses the existing SQLite/PostgreSQL adapter, with separate `os_records` and `os_activity` tables. It does not automatically copy storefront orders or customer information.

## First operating session

1. Import existing customers in Customers (CSV header `name,city,category,contact,phone,email,notes,source`). Only `name` is required. Existing identical customer identities are skipped.
2. Create partner prospects with source links, qualification notes, communication details and next follow-up dates.
3. Use Research desk to search recent Google News candidates or open Google Search/Maps. Review source evidence and rename headline candidates to the verified business name. Mark verified before converting to a lead.
4. Set lead stages, expected value, partner and next action. Convert won leads to customers.
5. Add quotations, record actual tax-exclusive procurement and variable costs, and link a referral partner only when applicable. Enter customer-facing scope and terms, then open the printable quotation and use Print / Save as PDF. Convert accepted quotations into offline orders. Mark collected only when money is received, and enter the payment date. Settled commission terms are protected against edits.
6. Add refill records with a linked customer, last refill date, quantity in grams and measured daily usage. The forecast recommends a reminder seven days before depletion unless you set a manual next action date.
7. Review the Overview and Action queue every morning. The founder-reported launch baseline is separate from actual recorded OS sales.

## Configuration

Uses existing `COMMERCE_ADMIN_PASSWORD`, `COMMERCE_SESSION_SECRET`, and commerce DB configuration. No additional dependency is required. The News search requires outbound HTTPS access to `news.google.com`; manual search links still work if the feed is unavailable. Source results are candidates and not automatically verified or contacted.

Optional AI drafts require server-only `OPENAI_API_KEY` and `HUME_OS_AI_MODEL` (choose a model available to your API account). They are generated only on explicit clicks and include the business name, city, category and record type. Contact details, internal notes and finance records are excluded. They are reviewable drafts, never automatically sent. Template drafts work without AI or API billing.

### Website consultation capture

The existing WhatsApp consultation flow remains unchanged by default. Set server-only `HUME_OS_CAPTURE_ENQUIRIES=true` after configuring production database storage, a retention/deletion procedure, and host-level rate protection for `POST /api/os-enquiries`. This enables an explicit optional CRM consent checkbox on the consultation form. A consented submission is recorded as a New lead with the business, contact, application, requirements, source and next action date. Same-day duplicate submissions are suppressed transactionally. A CRM record is not proof that the WhatsApp message was sent. Capture failures do not prevent WhatsApp from opening. The legacy webhook and individual product WhatsApp links are not changed. Do not enable this public endpoint until the production abuse protection and privacy handling are ready.

### Search Console

The signed-in workspace has a Search Console section with a manual refresh, 28-day clicks/impressions/CTR/position, previous-period comparisons, and the top 15 queries and pages. It uses final web search data ending three days before today; Google can omit recent or low-volume rows. Totals are queried separately from the top rows. No Search Console credentials are sent to the browser and no Search Console data is modified.

Enable the Search Console API in the Google Cloud project, authorize an OAuth client with the `https://www.googleapis.com/auth/webmasters.readonly` scope and obtain an offline refresh token for an account with access to the verified property. Configure the following server-only environment variables in the hosting dashboard (never commit them or paste secrets into chat):

- `HUME_GSC_PROPERTY` — exact verified property ID, e.g. `sc-domain:humespaces.in` if it is a domain property, or `https://www.humespaces.in/` if it is that URL-prefix property.
- `HUME_GSC_CLIENT_ID`
- `HUME_GSC_CLIENT_SECRET`
- `HUME_GSC_REFRESH_TOKEN`

Refresh the report in `/admin/os` after deployment. Missing credentials and failed API calls are explicitly shown, not replaced with estimates. Google documentation: https://developers.google.com/webmaster-tools/v1/how-tos/authorizing and https://developers.google.com/webmaster-tools/v1/searchanalytics/query.

## Development and verification

Run `npm run dev`, then open `http://127.0.0.1:3100/admin`. Run `npm run typecheck` and `node --import tsx --test tests/os.test.ts` for dedicated tests; `npm test` runs the repository suite. Use a separate local SQLite database and mock payment mode for test data.

## Scope of this initial implementation

Dashboard, partner and opening pipelines, on-demand research, CRM, customer CSV import, follow-ups, refill tracking, quote/order tracking, commission/profitability calculations, activity history, optional AI messaging drafts. The daily Codex workflow is scheduled separately; the consented website enquiry and read-only Search Console integrations are implemented but require production configuration. Future work includes other external data connectors, public partner registration, catalogue-level quotation line items and server-generated quotation PDFs, automated notifications, distributor access and reconciliation with existing online store orders. No production deployment or outgoing communication is performed by this code change.


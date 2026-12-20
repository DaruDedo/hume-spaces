# HUME Spaces search visibility audit

Observed 20 December 2026 in the owner's signed-in Google Search Console domain property, production website and Vercel domain settings. These observations are a baseline, not proof that any single issue caused the decline.

## Search performance

| Metric | Last 28 days | Previous 28 days |
| --- | ---: | ---: |
| Clicks | 12 | 18 |
| Impressions | 122 | 316 |
| CTR | 9.8% | 5.7% |
| Average position | 44.7 | 17.4 |

Impressions fell about 61% and clicks about 33%. Average position is across the changing query mix, not a rank for “fragrance solutions India”. The selected three-month report showed 48 clicks, 1.61K impressions and average position 18.4; the latest 24-hour view had 0 clicks and 4 impressions. The site has not vanished from Google.

The homepage grew from 8 to 10 clicks and 29 to 37 impressions in the 28-day comparison. Losses therefore need investigation at guide/query level rather than assuming the homepage stopped appearing. Recent queries include “hotel signature scent” (18 impressions), “scent zoning consultation” (5), and “doctor office scenting” (5). Query tables omit some queries for privacy, so displayed rows do not sum to totals.

## Technical findings

- Vercel permanently redirects `https://humespaces.in` to `https://www.humespaces.in/` (308); www returns 200.
- Before this change, the live homepage declared non-www as canonical, and robots.txt and sitemap used non-www URLs. This conflicts with the redirect and creates an avoidable hop for submitted URLs.
- Homepage robots metadata is `index, follow`; robots.txt allows public crawling. There is no observed site-wide crawl block.
- Both submitted hostname variants of sitemap.xml show Success in Search Console, with 2,432 discovered URLs. Submitting a second hostname does not create additional ranking value.
- The Page indexing report, last updated 14 December, shows approximately 2.2K indexed pages, 1,616 discovered but not indexed, 1,046 redirects and one noindex URL. Redirect/noindex counts require URL-level interpretation; they are not all errors. The existing hotel consolidation intentionally retires overlapping guides with permanent redirects.

## Changes prepared

- Normalize known HUME origins to the existing HTTPS www production domain, including legacy SITE_ORIGIN values. This updates canonical, Open Graph, sitemap, robots sitemap and structured-data URLs together.
- Describe fragrance solutions in India in homepage metadata and visible introductory copy.
- Add a server-rendered business-solutions introduction with links to hotel, office, retail, gym and equipment pages, plus practical supplier-selection criteria and an enquiry action.
- Add regression coverage for the domain mismatch. Preserve development/preview noindex behavior.

## Google Analytics is separate

No GA tag script was present on the inspected live homepage. Local NEXT_PUBLIC_GA_MEASUREMENT_ID is unset. The signed-in Analytics browser opened the Welcome / Start measuring page; no existing property was visible in that session. This does not rule out a property in a different Google account. Search Console is already connected and is the source of impressions, clicks and average positions above.

To activate GA4, obtain the existing HUME Spaces web-stream measurement ID if one exists. Otherwise the owner should create the account/property and accept Google's terms. Use the www website URL, India reporting timezone and INR. Set NEXT_PUBLIC_GA_MEASUREMENT_ID in Vercel before rebuilding. Do not invent an ID or reuse another site's property.

The integration sends explicit page_view, whatsapp_enquiry_click, whatsapp_enquiry_prepared and fragrance_selection_change events. Disable Enhanced Measurement automatic page views/history changes and other automatic collection as described in remaining-launch-inputs.md to avoid duplicate or uncontrolled collection. Verify an ordinary public-page visit and navigation in GA4 Realtime, and confirm opting out stops collection. A WhatsApp click is an enquiry action, not a confirmed message, sale or purchase. Missing historical GA data cannot be backfilled by installing a tag now.

## Recovery priorities

1. Deploy and verify that the homepage, product pages, robots.txt and every sitemap URL consistently use www. Reinspect the homepage and representative updated URLs in Search Console; resubmit the existing www sitemap after release. Avoid repeated daily submissions.
2. Compare the same 28-day periods by query and page, filtering country to India separately from the all-country baseline above. Export the data before making broader content consolidation decisions. Inspect important “discovered” examples and confirm Google's selected canonical.
3. Review the large collection of closely related guides. Improve useful destinations using real buyer questions, original installation details, approved product specifications and customer-approved project evidence. Consolidate only after checking intent, clicks and links, and preserve relevant questions with direct redirects. Do not mass-delete or noindex thousands of pages based only on the aggregate report.
4. Prioritize commercial fragrance solutions in India, hotel lobby scenting, office scenting, retail/showroom fragrance, commercial scent machines and compatible fragrance oil refills. Use existing industry/product pages rather than adding another set of near-duplicate keyword pages.
5. Obtain permission-backed customer case studies and real reviews, maintain accurate business profiles, and earn relevant partner/customer links. Substantiate the existing service-footprint and project-count claims before adding stronger claims. Do not label the business “India's best” without support.
6. Track weekly India impressions, clicks, landing pages and qualified enquiries; assess direction over comparable 28-day windows. Ranking and recrawl times are controlled by Google, and no first-place ranking is guaranteed.

References: [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [GA4 setup](https://support.google.com/analytics/answer/9304153).

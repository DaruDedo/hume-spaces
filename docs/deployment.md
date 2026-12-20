# Deployment: humespaces.in

Production domain: https://www.humespaces.in
Set SITE_ORIGIN=https://www.humespaces.in in the hosting provider environment before building, or use the production default. Both known HUME hostname values normalize to HTTPS www so canonicals, sitemap entries and structured data agree with the existing Vercel 308 redirect. Do not commit private environment files.

The website requires a Next.js-compatible host. Configure the root directory as this repository root, install with npm ci and build with npm run build. The existing npm start script binds to localhost:3100 for local preview; a self-managed production server should invoke Next with the host and port required by its platform.

Keep www.humespaces.in assigned to Production and humespaces.in permanently redirected to it. Apply only the DNS records supplied by the host and preserve existing email MX/TXT records. Verify HTTPS and the redirect after deployment.

After deployment, verify /robots.txt, /sitemap.xml, /llms.txt, product canonical URLs, WhatsApp links and mobile navigation. Add the domain to Google Search Console and submit its sitemap. Current enquiries open WhatsApp; the legacy API webhook is optional and is not required for the WhatsApp flow.

Repository: https://github.com/DaruDedo/hume-spaces. Verify the latest commit is deployed. SITE_ORIGIN can override the origin for a separate deployment; known HUME domains always resolve to the primary HTTPS www origin.


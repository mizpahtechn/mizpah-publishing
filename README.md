# Mizpah Publishing

Independent website for Mizpah Publishing House, maintained in its own GitHub repository and deployed as a separate Cloudflare Pages project.

## Cloudflare Pages production configuration

- Git repository: `mizpahtechn/mizpah-publishing`
- Production branch: `main`
- Root directory: leave blank (Cloudflare's default repository root)
- Build command: none
- Build output directory: `.`
- Entry point: `index.html`
- Planned production hostname: `publishing.mizpahtechnology.com.ng`

The repository includes Cloudflare Pages advanced-mode `_worker.js`, `_headers`, and `_redirects` files. The worker uses the Pages static-assets binding and maintains site navigation.

## Safety and separation

- This repository contains the Publishing site only; it does not replace or alter the Mizpah Technology website repository.
- The site reuses the existing Knowledge Center commerce and Supabase services. Before enabling live checkout on the Publishing hostname, allowlist `https://publishing.mizpahtechnology.com.ng` in the commerce service and Supabase Auth redirect settings, and update payment return/cancel URLs.
- Private PDF/EPUB editions and secrets are not included. Paid files remain in private storage.
- Do not commit API secrets, service-role keys, or private customer data.

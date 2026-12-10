# Mizpah Publishing

Independent static website for Mizpah Publishing House, maintained in its own GitHub repository and deployed as a separate Cloudflare Pages project.

## Cloudflare Pages production configuration

- Git repository: `mizpahtechn/mizpah-publishing`
- Production branch: `main`
- Root directory: blank (repository root)
- Build command: none (this is a static HTML/CSS/JavaScript site)
- Build output directory: `.`
- Production hostname: `publishing.mizpahtechnology.com.ng`

Cloudflare Pages should serve the repository's static files directly. Do not configure a framework preset, build command, alternate output directory, or a second Worker deployment. Legacy URL redirects are handled by `_redirects`; shared navigation is handled by `assets/js/publishing-shell.js`. There is intentionally no `_worker.js` HTML-rewriting layer.

## Cache policy

- HTML pages revalidate so new GitHub deployments become visible promptly.
- Static assets use short browser caching with stale-while-revalidate.
- Private account and checkout pages retain their no-index response headers.

## Safety and separation

- This repository contains the Publishing site only; it does not replace or alter the Mizpah Technology website repository.
- The site reuses the existing Knowledge Center commerce and Supabase services. Before enabling live checkout on the Publishing hostname, allowlist `https://publishing.mizpahtechnology.com.ng` in the commerce service and Supabase Auth redirect settings, and update payment return/cancel URLs.
- Private PDF/EPUB editions and secrets are not included. Paid files remain in private storage.
- Do not commit API secrets, service-role keys, or private customer data.

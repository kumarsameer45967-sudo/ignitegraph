# Ignitegraph — website source

Latest website source including Aakash Clothing in the homepage Work section and full Work page. The contact form creates a downloadable/copyable brief; it does not send emails automatically.

## Deploy via GitHub and Vercel
1. Extract the ZIP. Upload its extracted contents (including directories) to your existing GitHub repository; do not upload just the ZIP.
2. In Vercel, import the repo as an **Other** framework project. Keep the repository root as the Root Directory. The included vercel.json runs `npm run build` and serves `dist`.
3. Add `ignitegraph.in` in Vercel's Domains settings and apply the DNS records Vercel provides. The default canonical origin and sitemap are already set to `https://ignitegraph.in`.
4. Once Aakash Clothing is deployed publicly on Vercel, set `AAKASH_URL` in Ignitegraph's Vercel environment variables to that production URL and redeploy. Until then, the portfolio links to the existing owner-private preview.
5. When changing the agency domain later, set `SITE_URL` to your new HTTPS origin and redeploy.

## Build locally
Requires Node.js 18+. Run `npm run build`. No third-party packages are required. Serve the generated dist directory with a static HTTP server.

## Search indexing
Sitemap and robots.txt are bundled at the root and regenerated at build time. The sitemap lists the four actual pages: home, work, pricing and contact. Services and process are sections of the homepage, not separate pages. The preview build blocks crawlers; production allows indexing. Submit /sitemap.xml after the domain is live.

## Update an existing repository
Replace old source files with the extracted updated source at the repository root. Remove obsolete files that no longer belong to this version. Commit and push, then let Vercel redeploy. Do not commit a generated dist directory, node_modules, or credentials.

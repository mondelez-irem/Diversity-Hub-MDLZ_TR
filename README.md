# Mondelēz Türkiye DEI Hub — HTML prototype

## Run / GitHub Pages
Unzip the package. Upload the CONTENTS (index.html, CSS/JS and images folder) to the root of a repository. For a static Pages deployment, choose the repository's root as the source. No npm build is required. For local testing, serve over localhost, e.g. python -m http.server 8000.

IMPORTANT: This prototype contains internal DEI planning and survey data supplied by the project owner. Do not publish it to a publicly accessible GitHub Pages site or repository without company authorization and sanitization. A private repository does not necessarily make its Pages site private. Use company-approved hosting and identity access controls.

## Demo
Open Yönetim Paneli. Select irem (IT & Digital Maintenance) and enter DEI2026. This is a public demo code, not a company credential. The content maintenance account is irem.icerik. Hale is the DEI lead / final approval; Mithat, Sanem and Hava are review accounts. All default demo accounts have the same initial demo code.
Select Siteyi düzenle, choose a page, select a block and adjust its width (1–4 columns), card columns, colors, gradient and order. Create an event with a date on Etkinlikler. Add text, image (URL or upload), link and publish date on other pages. Save draft or preview; send for approval. Review in three separate demo admin sessions, then Hale gives final approval. İrem publishes the approved snapshot from İçerik Onayları.

## File structure
- index.html — entry point
- base.css — base layout and management interface
- editorial.css — existing photo-led visual style
- studio.css — visual editor, account and calendar styles
- data.js — initial document-derived content
- editorial.js — stories, TED selections, home renderer
- app.js — original navigation and management modules
- studio.js — local demo account, approvals, page editor and calendar
- images/ — illustrative generated workplace photographs

## Demo scope versus production
The site uses localStorage/sessionStorage; layouts, cases (metadata only), accounts and approvals are browser-local and not shared. No authentication or authorization is enforced by a server. Do not use real passwords, HR reports or personal data. Demo reset codes are stored as one-way SHA-256 hashes only; this is NOT a production password storage architecture.
For production, coordinate with Doğukan/IT on Microsoft Entra ID authentication and role claims, server-side access checks, SharePoint Lists or other approved storage (versioned content, layout drafts, approval decisions, calendar, tasks), Document Libraries for images, permission groups, and auditable publication. Anonymous cases need a separate confidential process, privacy and Legal review. The JSON layout export is a draft interchange format, not a global live deployment. Confirm licensing and SharePoint integration approach with IT.

## Representative photos and PDFs
Place lowercase PNG files in images/person/: hale.png, irem.png, mithat.png, sanem.png, hava.png, zeynep.png, esra.png, nur.png, zahide.png, ece.png, ipek.png. The hub shows equal alphabetical name/photo cards; missing photos show initials. The maintenance panel also accepts browser-local uploads. For shared photos use the repository folder.
Place approved PDFs in resources/ and add entries in resources/catalog.js (category 0 = guides, 1 = presentations, 2 = training, 3 = reading, 4 = watching, 5 = listening, 6 = articles). A PDF is viewed inline, without a download button; this is not DRM, and browser/source access may still allow copying. Do not publish internal PDFs to a public repository.
TR/EN switches interface language; editorial/user-uploaded documents retain their original language unless translated separately.

## Editable representative roster
In Management Portal → Representative photos, add or remove people (this does not delete login accounts). The Hub updates in the same browser. For GitHub-wide updates, export representatives.js and replace images/person/representatives.js in the repository. Add a 600 × 600 PNG named according to the path shown in the maintenance panel. Browser-local uploaded photos remain local; repository PNGs are shared.

## 2027 edition
This release uses a new cache version in index.html. Upload all files (including edition2027.js, edition2027.css, hub-updates.js and the two nested configuration files) without flattening directories. Representative cards show names and photos only. The 2027 plan is pending; the 2026 archive is historical planning information, not confirmed completion. The language switch is in the header. Public resource catalogue entries must explicitly have visibility: "public". Internal documents must remain on permission-controlled SharePoint, never in public GitHub Pages. The feedback channel remains unavailable until the approved backend is connected. The sign-in form intentionally does not expose default account names or access codes, but static client-side sign-in is NOT a security boundary.

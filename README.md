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

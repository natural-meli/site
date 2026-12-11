# Natural MELI final deployment — PWA + CMS + dual payments

## Root layout (keep these together)

Upload the following files and folders to the **same Cloudflare Pages site root**:

- `index.html` — public/member marketplace
- `cms.html` — CMS dashboard (open at `/cms.html`)
- `manifest.webmanifest` — installable app metadata
- `sw.js` — service worker for the app shell
- `icons/` — app icons for Android, iPhone/iPad and desktop

Do not put the CMS in a separate subfolder. The two HTML files belong side-by-side in the root.

## What changed in this release

- Existing 18+ self-declaration remains the first screen. A visitor must confirm they are 18 or older before the marketplace is revealed. This is an age gate, not independent identity/age verification.
- After consent, a small install suggestion appears. Android/desktop browsers that support the native install prompt launch it directly. iPhone/iPad show Safari's Share → Add to Home Screen instructions; desktop/Android have browser-menu instructions as a fallback.
- Added PWA manifest, app icons, and a service worker. The service worker caches only the public app shell and static assets; it does not cache `/api/` requests, member records, wallet details, payment data, or authenticated responses.
- Raised the 18+ gate above sticky headers and navigation so the header cannot cover the consent panel.
- Made the language selector and public login button more compact. The Google Translate widget is kept offscreen rather than `display:none`, so its selector can initialize; language changes use the loaded selector and report when the external translation service is unavailable.

## Publish the frontend

1. Back up the current Pages repository.
2. Put `index.html`, `cms.html`, `manifest.webmanifest`, `sw.js`, and `icons/` in the repository root.
3. Commit and push / deploy to Cloudflare Pages.
4. Use HTTPS (Cloudflare Pages provides this). PWA installation and service workers require a secure context.
5. Visit the site, accept the 18+ prompt, then use the install suggestion. For iOS, open the site in Safari and use Share → Add to Home Screen.

The CMS remains at `https://YOUR-DOMAIN/cms.html` and the marketplace remains at the root URL.

## Backend

The `backend/` folder is included unchanged from the final dual-payment release. If that backend has already been deployed and its migration applied, do not redeploy it just for this frontend/PWA change. If it has not yet been deployed, follow `backend/README.md` and the backend deployment steps from your previous release notes.

## Notes

- A PWA can be installed on supported browsers. iOS/iPadOS does not expose the same automatic `beforeinstallprompt` event as Chromium; the site therefore displays the correct manual Safari installation steps.
- The service worker provides an app shell offline fallback only. Features that require the backend or a live network connection still need internet access.
- Browser translation is provided by Google's external translation service and requires internet access. If Google Translate is blocked by the browser/network, the site displays a retry message rather than forcing a reload loop.

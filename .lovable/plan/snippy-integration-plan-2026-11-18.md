# Snippy integration plan

## Goal
Build **Snippy — Code worth sharing.** as an independent developer product at `darrellmucheri.com/snippy`, without replacing the portfolio, its admin area, its blog or its project pages.

## Existing project
- The portfolio already uses TanStack Start, React, file-based routing and Lovable Cloud for content, accounts and uploads.
- The homepage owns its navigation and footer; other public pages have their own layouts. Snippy can therefore get a separate layout without rewriting the portfolio.
- Portfolio editing stays owner-only. Snippy users get their own accounts and profiles, not portfolio admin access.
- The existing deployment can serve both experiences on the same domain. No second app service, domain, router or hosting rewrite file is needed.
- The current request's project pages and Markdown blog improvements are complete; this plan covers the separately uploaded Snippy brief.

## Preservation and design
- Keep all existing URLs, content, uploads, account access and publishing configuration working.
- Give Snippy its own navigation, sidebar, mobile menu, light/dark themes and account screens, with a small portfolio link.
- Use a focused developer workspace inspired by Linear, GitHub and VS Code: neutral surfaces, precise typography, clear file hierarchy and restrained motion.
- Scope every Snippy style and theme to its own layout. Portfolio background boxes and pointer effects must not appear inside the editor.
- Ship real controls and persisted data, not placeholder actions or simulated backend results.

## Delivery phases

### 1. Isolated shell and accounts
- Add the Snippy application layout and its public entry screen, sign-in and registration screens.
- Establish confirmed-email accounts, public developer profiles and private settings using the existing account service.
- Preserve the portfolio owner's existing admin role. Ordinary Snippy users never inherit it.
- Add loading, empty, error and permission-denied states from the start.

### 2. Dashboard and multi-file editor
- Build the real dashboard: recently edited, public, private, starred and bookmarked snippets; collections; activity; view/copy totals; grid/list switch.
- Load Monaco only inside the hydrated editor. Add file creation, rename/delete, language selection/detection and file explorer.
- Support manual saving, debounced autosave, dirty-state feedback and protection against losing edits.
- Store snippet metadata, files, tags and revisions separately from portfolio records.

### 3. Sharing and exports
- Implement public, unlisted, private and password-protected sharing with unique URLs.
- Public discovery includes only public snippets. Unlisted content is available only through its share link; private content requires authorized access.
- Validate password access on the server, store password hashes rather than plaintext and rate-limit unlock attempts.
- Add copy, individual file downloads, ZIP exports, QR sharing and sandboxed embeds.
- Raw URLs return actual file contents with safe download/content-type headers and the same access checks as the shared snippet.

### 4. Versions and organization
- Save durable revisions; show history, file comparisons and restore actions.
- Add collections, tags, search, stars and bookmarks.
- Enforce collection ownership and prevent private snippets from leaking through collections, search or profile listings.

### 5. Discovery and collaboration
- Add public exploration, developer profiles, comments and persisted notifications.
- Add collaborator invitations and explicit read/edit permissions with owner-controlled removal.
- Add GitHub Gist import for public Gists; private Gists require a properly connected GitHub account, not pasted credentials.
- Add moderation tools in Snippy's own admin area without changing portfolio permissions.

### 6. Productivity and AI
- Add command palette, keyboard shortcuts, editor quick actions and accessible tooltips.
- Add real AI code explanation and formatting through Lovable AI, with clear pending/error states and review-before-replace behavior.
- Never send private code to AI automatically. Run AI only when the authorized user requests it.
- Optional code execution is a separate integration: enable it only with a verified sandbox service, explicit runtime/resource limits and network isolation. Never execute submitted code inside the portfolio server.

### 7. Verification and deployment
- Test signed-in save/edit/readback, multi-file operations, autosave, sharing, raw downloads, revisions, restoration and collaboration.
- Test anonymous, owner, collaborator and unrelated-user access for every visibility mode, including direct endpoint calls.
- Open and refresh every implemented Snippy URL, then recheck the homepage, blog, projects, portfolio admin and existing media.
- Check desktop/mobile framing, keyboard access, reduced motion and production compilation through the project's existing checks.
- Publish only after working flows are verified; an uploaded brief or an approved plan is not a live deployment.

## Technical structure
- Keep TanStack Start's existing router, Vite setup and root document. Add a `snippy` layout route that renders its child outlet and isolated module code under `src/features/snippy/`.
- Public screens: `/snippy`, `/snippy/login`, `/snippy/register`, `/snippy/explore`, `/snippy/s/$snippetId`, `/snippy/profile/$username` and access-checked sharing/embed/raw surfaces.
- Signed-in screens: `/snippy/dashboard`, `/snippy/new`, snippet edit/history, collections/detail, settings, developer tools and Snippy admin. Use Snippy-specific nested account/permission boundaries that send users to Snippy sign-in, not portfolio admin.
- Preserve automatic route-level splitting. Do not import Monaco or browser-only code into server-rendered modules at module scope.
- Add logically isolated `snippy_*` tables in the existing public schema with explicit grants and row-level policies. Profile and role data remain protected; do not derive roles from editable user metadata.
- Use authenticated server functions for internal writes and private reads; public functions expose only authorized/public fields. Use server routes for raw files and embeds, validating share/password access inside each handler.
- Reuse the existing account service and token attachment, but do not change owner assignment or current portfolio table policies.
- Keep private Snippy media out of the portfolio's publicly served `/media/*` path. If uploads are needed, use separate private storage and permission-checked delivery.
- Use a server-safe ZIP library for exports, Web Crypto for password protection and durable storage for revisions and counters.

## Scope and dependencies
The full brief is a multi-phase product, not a single visual addition. Each phase must be functional and checked before moving on. Private GitHub imports and optional secure execution depend on their service connections; ask for those through secure platform settings when needed, never in chat. Snippy implementation starts after this plan is reviewed.
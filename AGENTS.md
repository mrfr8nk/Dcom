<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the portfolio home as one index route with anchored sections; blog pages live at /blog and /blog/$slug, project pages at /project and /project/$projectId using stable record IDs, and admin under _authenticated so public content stays shareable without changing existing URLs.
- Define portfolio appearance, contrasting editorial section surfaces, reusable glass tokens and reduced-motion-safe animations in the global design system, with shared Button variants for controls; this keeps public and admin views consistent when the palette changes.
- Mount a single shared client motion layer for route-aware scroll reveals and fine-pointer effects; use shared arc text, image-loading and page-skeleton components so public and admin views stay consistent without delaying real content.
- Projects, skills, designs, posts and the CV link come from Lovable Cloud tables, read publicly via server functions and edited only by the admin role; outgoing links point to original repositories or live sites, never invented demos.
- Uploaded files go to the private media bucket and are served through the /media/* server route, because the workspace blocks public buckets.
- Admin access is granted by a signup trigger to the owner's email only; roles live in user_roles.
- Render editorial Markdown through react-markdown and remark-gfm without raw HTML; derive reading time and heading anchors from the parsed syntax tree so articles and previews use the same calculations.
- Isolate Snippy in its own /snippy layout and src/features/snippy module with scoped light/dark tokens; suppress portfolio visual effects there so the existing portfolio remains unchanged.
- Snippy code writes use the authenticated atomic save RPC with optimistic revisions; protected/unlisted content is delivered only through server-checked share/raw access, never anonymous table reads.
- Load Monaco and its bundled worker after hydration; keep browser editor modules out of SSR imports and use real persisted files, revisions, collections and social records.
- Snippy private screens use client-only account guards for navigation and authenticated server functions/RLS for actual authorization; this avoids sharing portfolio admin's login destination.
- Public Snippy discovery uses column-limited anonymous summary reads; password/private code and raw files use server access checks with no-store responses so shared caches cannot leak code.

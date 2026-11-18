# Darrell Mucheri — Portfolio

A full-stack developer portfolio with a liquid-glass interface, scroll animations, project showcase, graphic-design gallery, blog, downloadable CV, and owner-only content management.

**Website:** https://darrellmucheri.com  
**GitHub profile:** https://github.com/mrfr8nk

## Contents

- [Features](#features)
- [Snippy workspace](#snippy-workspace)
- [Technology and structure](#technology-and-structure)
- [Local development](#local-development)
- [Deploy to Render as one service](#deploy-to-render-as-one-service)
- [Environment variables](#environment-variables)
- [Backend and self-hosting limitations](#backend-and-self-hosting-limitations)
- [Content management](#content-management)
- [Custom domain and SEO](#custom-domain-and-seo)
- [Deployment checklist](#deployment-checklist)
- [Troubleshooting](#troubleshooting)

## Features

- Animated single-page portfolio with anchored navigation, mobile menu, skills, experience, and contact sections.
- Real project links, including Fundo AI and St. Mary's High School.
- Filterable design gallery with an image lightbox.
- Blog listing and individually addressable posts.
- Downloadable CV, with an owner-managed replacement option.
- Private admin area for CV, designs, posts, projects, and skills.
- Page metadata, sitemap, robots file, and custom DM branding.
- Reduced-motion support.

**Contact form:** opens the visitor's email application with a prefilled message; it does not send email from the server or save enquiries.

Some designs and blog posts are demonstration content, skill percentages are estimates, and the initial CV needs the owner's review.

## Technology and structure

## Snippy workspace

Snippy is a separate code-sharing experience at `/snippy`. The portfolio homepage, blog, projects and owner-only `/admin` remain separate.

- Email/password accounts with email confirmation, plus configured Google and Lovable sign-in.
- Dark/light workspace, mobile navigation, command palette and developer profiles.
- Multi-file Monaco editor, manual saving, debounced autosave, optimistic version checks and durable history/restore.
- Public, unlisted and private snippets; owner-managed password links with hashed passwords and rate-limited unlock attempts.
- Copy code, file and ZIP downloads, raw URLs, QR sharing and permission-checked embeds. Submitted code is never executed by the application.
- Private collections, search, stars, bookmarks, comments, collaborator read/edit permissions and notifications.
- Public GitHub Gist import and explicit-request AI explanation/formatting with review before applying output.
- Owner-role moderation at `/snippy/admin`; normal Snippy accounts do not gain portfolio admin rights.

**Verified in the local preview:** authenticated code save/readback, multi-file autosave, public and private access, password unlock/raw access, ZIP export, QR, comments, reactions, collections, version restore, profiles, AI explanation and mobile navigation. OAuth redirects, public Gist imports and a second account’s collaborator flows still require end-to-end checks. Private GitHub imports and isolated code execution are not connected and have no pretend controls.

Snippy uses the managed runtime’s private credentials plus a server-only `SNIPPY_SESSION_SECRET`. AI uses Lovable’s managed Gateway configuration. These are not exposed through the admin UI. External Render hosting must replace the same managed-server dependencies described below before Snippy can work there. Never copy private runtime credentials into browser configuration.

### Technology and structure

| Area | Technology |
| --- | --- |
| Application | React 19, TypeScript, TanStack Start and Router |
| Data loading | TanStack Query and server functions |
| Styling | Tailwind CSS v4, shared UI components, global glass design tokens |
| Build / production server | Vite and Nitro |
| Managed data, accounts, uploads | Lovable Cloud |
| Testing | Vitest |

```text
src/
  routes/
    __root.tsx                Shared document, styles and notifications
    index.tsx                 Portfolio home and anchored sections
    auth.tsx                  Admin sign-in
    blog.index.tsx            Blog listing
    blog.$slug.tsx            Individual blog post
    media.$.tsx               Uploaded-file delivery
    _authenticated/
      route.tsx               Authentication boundary
      admin.tsx               Owner's content editor
  lib/content.functions.ts    Public portfolio and blog reads
  integrations/               Managed account and backend clients
  styles.css                  Design system and animations
public/                       Static assets, fallback CV and SEO files
vite.config.ts                Framework and deployment configuration
bun.lock                      Locked dependency versions
```

### URLs

| URL | Purpose |
| --- | --- |
| `/` | Portfolio |
| `/blog` | Published posts |
| `/blog/<slug>` | One published post |
| `/auth` | Sign-in |
| `/admin` | Protected content management |
| `/media/<path>` | Uploaded portfolio files |

## Local development

Install a recent Node.js LTS release compatible with Vite and [Bun](https://bun.sh/docs/installation). Use Node.js 22.12 or newer; Node.js 24 LTS is a suitable choice.

Clone **this portfolio's repository**, not merely the owner's GitHub profile:

```sh
git clone <your-portfolio-repository-url>
cd <your-portfolio-repository-folder>
bun install --frozen-lockfile
```

Provide the variables below in your local environment, then run:

```sh
bun run dev
```

Open the address printed by Vite. Do not commit private credentials or local environment files. Generated integration clients should not be edited manually.

### Commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Local development |
| `bun run test` | Tests |
| `bun run lint` | Lint checks |
| `bun run build` | Production build for the selected Nitro target |
| `bun run preview` | Local build preview; not a Render production start command |

## Deploy to Render as one service

> **Important:** one Render **Web Service** can serve the frontend, server-rendered pages, server functions, and static assets together. The database, accounts, and uploaded files still need an external managed backend. This is not an all-in-one database deployment.
>
> The current Lovable Cloud integration has a self-hosting limitation: `/media/*` requires a private server credential that Lovable Cloud does not expose. Hosting the application on Render alone will not make that credential available. Read [Backend and self-hosting limitations](#backend-and-self-hosting-limitations) before moving the live site.

### 1. Connect the repository

1. Push the portfolio source and `bun.lock` to your connected GitHub repository.
2. In Render, select **New → Web Service** and connect that repository.
3. Select the branch containing this app.
4. Leave **Root Directory** empty if `package.json` is at the repository root.
5. Choose the **Node** runtime, not a Static Site.

### 2. Set the build and start commands

**Build Command:**

```sh
bun install --frozen-lockfile && bun run build
```

**Start Command:**

```sh
node .output/server/index.mjs
```

Set the following Render environment variables **before the first build**:

```text
NODE_VERSION=24
NITRO_PRESET=node-server
HOST=0.0.0.0
```

Also add the backend variables in the next section. Render provides `PORT`; Nitro reads it automatically. Do not set a conflicting `NITRO_PORT` or hard-code a listening port.

`NITRO_PRESET=node-server` selects the Node production server through the existing build configuration outside Lovable. No second frontend service, separate API service, custom Express server, or routing rewrite is required. Lovable's own build environment retains its managed deployment target.

The start command expects Nitro's default Node output at `.output/server/index.mjs`. Do not use `vite dev` or `vite preview` to serve production traffic.

### 3. Deploy and inspect

1. Click **Create Web Service**.
2. Confirm the build succeeds and the server starts listening on Render's assigned port.
3. Open the generated `onrender.com` address.
4. Check `/`, `/blog`, a real published post, `/auth`, and the CV download.
5. Refresh a blog URL directly to confirm server routing works.
6. Complete the checklist below before changing domain DNS.

**Verification status:** these instructions are based on the installed build configuration; a real Render deployment has not been performed from this workspace.

## Environment variables

Enter values in **Render → your service → Environment**. Copy only approved configuration from your backend provider; never paste private credentials into source code or this README.

| Variable | Needed for | Visibility / timing |
| --- | --- | --- |
| `NODE_VERSION` | Supported Node release (`24`) | Render configuration |
| `NITRO_PRESET` | Node deployment target (`node-server`) | Build time |
| `HOST` | Listen on all interfaces (`0.0.0.0`) | Runtime |
| `SUPABASE_URL` | Server-side backend connection | Runtime; also present during build for any prerendered reads |
| `SUPABASE_PUBLISHABLE_KEY` | Server-side public and authenticated backend requests | Publishable configuration |
| `VITE_SUPABASE_URL` | Browser backend connection | Build time; bundled into browser code |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Browser sign-in, content editing and uploads | Build time; publishable, not a private key |
| `SUPABASE_SERVICE_ROLE_KEY` | Current `/media/*` file-delivery implementation | **Private, server-only; unavailable from Lovable Cloud** |

The `SUPABASE_*` names are the exact identifiers used by this application's integration code. The server URL must reach the same backend as the browser URL. A Lovable-internal runtime address may not be reachable from Render: use your provider's externally accessible connection configuration when self-hosting.

Changing `VITE_*` values requires a new build, not just a server restart. Never create a `VITE_` variable containing a private server key. Do not put private values in `render.yaml`, Git, screenshots, or logs.

## Backend and self-hosting limitations

### Keep Lovable Cloud

The portfolio currently uses Lovable Cloud for:

- `projects`, `skills`, `designs`, `posts`, and `site_settings`.
- Accounts and protected `user_roles` assignments.
- A private `media` bucket for uploaded CVs, designs, and blog covers.

Render does not create or copy any of these automatically. Existing public content and account operations require the managed backend to be externally reachable and its authentication settings to allow the Render/domain URLs.

**Uploaded files are the key blocker:** the existing `/media/*` handler downloads private files using `SUPABASE_SERVICE_ROLE_KEY`. Lovable Cloud does not provide that key or the database password for external hosting. Do not try to extract either from generated files. Without a supported replacement for file delivery, uploaded images and replacement CVs will not work on Render, even if the homepage loads. The bundled fallback CV is a static file and does not require this handler.

The Google button also uses Lovable's managed sign-in integration. Do not assume it supports an arbitrary Render origin; verify provider support and allowed redirects. Email/password sign-in is a separate flow that also needs verification against the configured backend.

### Fully independent hosting

For a fully working independent deployment, migrate to a backend you control and adapt the integration before launch:

1. Export the application schema and content through supported Lovable Cloud export options. Snippy migration history is in `drizzle/migrations`; generated TypeScript types alone do not recreate the complete portfolio database.
2. Recreate tables, constraints, functions, grants, row-level access policies, and owner-role assignment. Keep admin privileges in protected role records, not editable account metadata.
3. Migrate uploaded files to private storage and preserve or update saved file paths.
4. Plan account migration separately; do not assume exporting application tables also exports passwords or account sessions.
5. Configure the provider's browser/public connection values and its private server credential in Render's environment.
6. Adapt the managed Google sign-in integration to a supported flow if required, and register the actual callback URLs.
7. Verify the owner can edit content and an ordinary visitor cannot.

This still uses **one Render application service**, but the managed backend remains a separate external dependency. Backend migration and sign-in changes are not implemented by this documentation.

## Content management

Open `/auth`, sign in with the owner's account, then use `/admin`:

| Tab | Actions |
| --- | --- |
| CV | Upload a replacement PDF |
| Designs | Add images, edit details, show/hide, or delete pieces |
| Blog | Create/edit posts and choose draft or published |
| Projects | Manage project descriptions, tags, and original links |
| Skills | Edit skills, groups, and levels |

Owner-only access is enforced by backend roles and access policies, not merely the sign-in page. Preserve that enforcement when migrating. Files in the portfolio media bucket are intended to appear publicly on the portfolio through the file-delivery route; do not upload confidential documents there.

## Custom domain and SEO

1. First verify the Render-generated URL.
2. Add `darrellmucheri.com` in **Render → Settings → Custom Domains**.
3. Apply the exact DNS records Render supplies in your domain provider. Replace conflicting records only when ready to move traffic.
4. Add `www.darrellmucheri.com` separately if desired and choose one canonical destination.
5. Wait for Render's domain verification and HTTPS certificate.
6. Confirm HTTPS, direct blog links, sign-in redirects, images, and downloads on the final domain.

Canonical metadata and sitemap URLs currently target `https://darrellmucheri.com`. Keep them aligned with the final primary domain. When publishing new posts, review `public/sitemap.xml`; admin publishing does not automatically update that static file. Submit the sitemap in Google Search Console after the domain is live.

Render deployments and Lovable publishing are separate: changing this repository can trigger Render's auto-deploy when enabled; updating the Lovable-hosted frontend uses Lovable's Publish/Update dialog. Avoid sending the same domain to two hosts at once.

## Deployment checklist

- [ ] Build completed with `NITRO_PRESET=node-server`.
- [ ] Server listens on `0.0.0.0` and Render's `PORT`.
- [ ] Homepage shows the expected real projects, skills, and designs.
- [ ] Blog listing, individual posts, and direct refreshes work.
- [ ] Static CV downloads correctly.
- [ ] Uploaded designs, covers, and replacement CVs work through `/media/*`.
- [ ] Owner signs in and a content edit reads back through the public site.
- [ ] Visitors and non-owner accounts cannot edit content.
- [ ] Google sign-in succeeds on the final domain, if retained.
- [ ] Contact form opens the visitor's email app with the entered message.
- [ ] Custom domain, HTTPS, canonical metadata, and sitemap agree.
- [ ] Private credentials are absent from Git and browser bundles.
- [ ] Placeholder samples and estimated skill levels have been reviewed.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `.output/server/index.mjs` is missing | Ensure `NITRO_PRESET=node-server` was set during the build outside Lovable; inspect the build logs and redeploy. |
| Render reports no open port | Use the production Node start command, set `HOST=0.0.0.0`, and remove conflicting port overrides. |
| `bun` is not found | Confirm the service is using Render's native Node runtime and consult its current Bun support documentation. |
| Install fails with a lockfile error | Keep `package.json` and `bun.lock` in sync; update the lockfile deliberately rather than disabling frozen installs. |
| Server reports missing backend variables | Add the server-side variables in Render; check network reachability to the configured backend. |
| Site loads with empty content | Verify backend connection values and public-read policies; current public queries fall back to empty lists on query errors. |
| Uploaded images or CVs fail | Check the private-file delivery dependency; the unavailable Lovable Cloud server key is not solved by redeploying. |
| Sign-in redirect fails | Verify the final origin and allowed callback URLs with the account provider; check the managed Google integration separately. |
| New browser connection values are ignored | Redeploy with a fresh build; `VITE_*` values are compiled into the frontend. |
| Direct blog links fail | Deploy as a Web Service, verify the post is published, and inspect server logs; do not add SPA rewrites. |

### Reference documentation

- [Render Node applications](https://render.com/docs/deploy-node-express-app)
- [Render web services](https://render.com/docs/web-services)
- [Render Node versions](https://render.com/docs/node-version)
- [Render Bun support and versions](https://render.com/docs/bun-version)
- [Render environment variables](https://render.com/docs/configure-environment-variables)
- [Render custom domains](https://render.com/docs/custom-domains)
- [Nitro Node deployment](https://nitro.build/deploy/node)
- [Lovable self-hosting](https://docs.lovable.dev/tips-tricks/self-hosting)

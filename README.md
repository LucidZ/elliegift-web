# Ellie Gift — web

Web surface for [Ellie Gift](https://github.com/LucidZ/Ellie-Gift) (the
React Native app): invite landing pages, universal-link plumbing, and
eventually the desktop buyer view. Shares the same Supabase backend as
the app — the mobile repo's `supabase/` directory is the single source
of truth for migrations.

## Stack & hosting

- Next.js (App Router) with `output: "export"` — fully static, no server.
  Anything dynamic happens client-side against Supabase.
- Deployed on **Cloudflare Pages** at **elliegift.com**.
  Build command `npm run build`, output directory `out`.
- `public/_headers` and `public/_redirects` are Cloudflare Pages config:
  the AASA content-type and the `/invite/*` rewrite live there.

## Invite links

`https://elliegift.com/invite/<token>` opens the app via universal links
(`public/.well-known/apple-app-site-association`); browsers get the
static `/invite/` page instead. Security rules for that page are strict —
see `docs/invite-links.md` in the mobile repo:

- Nothing person-specific pre-auth: no names, photos, or gifts, and no
  Supabase calls from this page. Link previews must stay generic.
- Redemption happens only in the app via authenticated-only RPCs
  (`preview_share_link` / `redeem_share_link`).

## Development

```bash
npm install
npm run dev    # local dev server
npm run build  # static export to out/
```

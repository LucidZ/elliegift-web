import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site for Cloudflare Pages: `next build` emits `out/`.
  // Anything dynamic (invite tokens, future buyer views) happens
  // client-side against Supabase — no server, no adapter to maintain.
  output: "export",
  // Emit `/invite/index.html` (not `/invite.html`) so Cloudflare Pages'
  // `_redirects` rewrite `/invite/* → /invite/` resolves to a real file.
  trailingSlash: true,
};

export default nextConfig;

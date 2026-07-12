import type { Metadata } from "next";
import OpenInApp from "./open-in-app";

// One static page serves every /invite/<token> URL (Cloudflare rewrites
// them here; the token is read client-side from the path). SECURITY:
// everything on this page must stay generic — no names, no card data,
// no Supabase calls. Link previews and signed-out visitors learn only
// that an invite exists, never what or whose it is. The share_links
// RPCs are authenticated-only, so redemption happens in the app.
export const metadata: Metadata = {
  title: "You're invited — Ellie Gift",
  description: "Someone invited you to a gift list on Ellie Gift.",
  robots: { index: false },
  openGraph: {
    title: "You're invited to a gift list",
    description: "Open this invite in the Ellie Gift app to join.",
  },
};

export default function InvitePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-6">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl bg-surface p-10 text-center shadow-sm">
        <span className="text-5xl" role="img" aria-label="gift">
          🎁
        </span>
        <h1 className="text-2xl font-bold text-sage-dark">
          You&rsquo;re invited to a gift list
        </h1>
        <p className="text-muted">
          Someone wants to plan gifts together on Ellie Gift. Open this
          invite in the app to see who — you&rsquo;ll need an account to
          join.
        </p>
        <OpenInApp />
        <p className="text-xs text-muted">
          Don&rsquo;t have the app yet? Ellie Gift for iPhone is coming to
          the App Store soon.
        </p>
      </div>
    </main>
  );
}

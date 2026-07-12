"use client";

import { useEffect, useState } from "react";

// Tokens are 32 hex chars, minted by the create_share_link RPC in the
// mobile repo (supabase/migrations/20260709_share_links.sql).
const TOKEN_RE = /^\/invite\/([0-9a-f]{32})\/?$/i;

// Reads the token from the URL path and offers the custom-scheme link
// for people who have the app but reached this page in a browser
// (universal links skip the page entirely when the association works).
export default function OpenInApp() {
  const [appUrl, setAppUrl] = useState<string | null>(null);

  useEffect(() => {
    const match = window.location.pathname.match(TOKEN_RE);
    if (match) setAppUrl(`elliegift://invite/${match[1]}`);
  }, []);

  if (!appUrl) return null;

  return (
    <a
      href={appUrl}
      className="rounded-xl bg-sage-dark px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
    >
      Open in Ellie Gift
    </a>
  );
}

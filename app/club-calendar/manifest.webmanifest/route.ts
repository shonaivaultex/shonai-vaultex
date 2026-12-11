export function GET() {
  return Response.json({ id: "/club-calendar/", name: "VAULTEX CALENDAR", short_name: "カレンダー", start_url: "/club-calendar", scope: "/club-calendar", display: "standalone", background_color: "#090a0c", theme_color: "#090a0c", lang: "ja", icons: [{ src: "/club-calendar/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }] }, { headers: { "Content-Type": "application/manifest+json" } });
}

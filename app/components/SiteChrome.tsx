"use client";

import { usePathname } from "next/navigation";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/club-calendar" || path.startsWith("/club-calendar/")) return null;
  return children;
}

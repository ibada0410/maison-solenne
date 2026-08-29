"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/collections", label: "Collections" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/site", label: "Site & navigation" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/messages", label: "Messages" },
];

export function AdminNav({ unread = 0 }: { unread?: number }) {
  const pathname = usePathname();
  return (
    <nav className="admin-nav">
      {LINKS.map((l) => {
        const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} data-active={active}>
            {l.label}
            {l.href === "/admin/messages" && unread > 0 ? ` (${unread})` : ""}
          </Link>
        );
      })}
    </nav>
  );
}

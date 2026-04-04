"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/work", label: "Tech Career" },
  { href: "/comedy", label: "Comedy" },
  { href: "/projects", label: "Projects" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/90 backdrop-blur-sm border-b border-[var(--border)]">
      <div className="max-w-[1340px] mx-auto px-12 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          AT<span className="accent">.</span>
        </Link>

        <Link
          href="mailto:abd.thr14@gmail.com"
          className="text-sm font-medium px-4 py-2 bg-[var(--accent)] rounded-xl hover:opacity-90 transition-opacity" style={{ color: '#ffffff' }}
        >
          Get in Touch
        </Link>
      </div>

      {/* Mobile menu - hidden for now */}
      {/* {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-6 py-4 space-y-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block text-sm ${
                pathname === l.href ? "text-[var(--accent)]" : "text-[var(--muted)]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )} */}
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },

];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nb-header">
      <Link href="/" onClick={close} className="nb-brand" aria-label="Cafe Bonds home">
        <span className="nb-brand-cafe">Café</span>
        <span className="nb-brand-name">Bonds</span>
        <span className="nb-brand-tagline">a place where bonds are brewed</span>
      </Link>

      <button
        type="button"
        className={`nb-toggle ${open ? "nb-open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="main-menu" className={`nb-menu ${open ? "nb-open" : ""}`}>
        <div className="nb-menu-inner">
          <nav className="nb-nav">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={`nb-link ${pathname === href ? "nb-active" : ""}`}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link href="/findus" onClick={close} className="nb-visit">
            Visit Us
          </Link>
        </div>
      </div>
    </header>
  );
}
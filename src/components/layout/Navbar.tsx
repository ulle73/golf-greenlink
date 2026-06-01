"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getCompareIds } from "@/lib/compare-store";

const navLinks = [
  { href: "/klubbar", label: "Hitta klubb" },
  { href: "/jamfor", label: "Jämför klubbar" },
  { href: "/nybörjare", label: "Om medlemskap" },
  { href: "/dashboard", label: "För klubbar" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [compareCount, setCompareCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setCompareCount(getCompareIds().length);

    const handleUpdate = (e: CustomEvent) => {
      setCompareCount((e.detail as string[]).length);
    };
    window.addEventListener("greenlink:compare-updated", handleUpdate as EventListener);

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("greenlink:compare-updated", handleUpdate as EventListener);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(247,243,234,0.97)" : "var(--color-cream)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid var(--color-border)",
        boxShadow: scrolled ? "var(--shadow-nav)" : "none",
        transition: "background 0.2s, box-shadow 0.2s",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", height: "60px", gap: "2rem" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.375rem", textDecoration: "none" }}>
          <span style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "var(--color-primary)",
          }}>
            GreenLink
          </span>
          <span style={{
            width: 6, height: 6,
            borderRadius: "50%",
            background: "var(--color-gold)",
            display: "inline-block",
            marginBottom: 4,
          }} />
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "1.5rem", flex: 1, marginLeft: "1rem" }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.875rem",
                fontWeight: pathname.startsWith(link.href) ? 600 : 400,
                color: pathname.startsWith(link.href) ? "var(--color-primary)" : "var(--color-charcoal)",
                borderBottom: pathname.startsWith(link.href) ? "2px solid var(--color-primary)" : "2px solid transparent",
                paddingBottom: "2px",
                transition: "color 0.15s, border-color 0.15s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginLeft: "auto" }}>
          {/* Compare badge */}
          {compareCount > 0 && (
            <Link href="/jamfor" className="btn btn-outline btn-sm" style={{ position: "relative" }}>
              Jämför
              <span style={{
                background: "var(--color-primary)",
                color: "white",
                borderRadius: "50%",
                width: 18, height: 18,
                fontSize: "0.7rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
              }}>
                {compareCount}
              </span>
            </Link>
          )}
          <Link href="/dashboard" className="btn btn-ghost btn-sm desktop-nav">
            Logga in
          </Link>
          <Link href="/klubbar" className="btn btn-primary btn-sm" style={{ display: "none" }} id="nav-cta">
            Hitta klubb
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            aria-label="Öppna meny"
            style={{
              background: "none",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "0.4rem 0.6rem",
              cursor: "pointer",
              display: "none",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <path d="M18 6L6 18M6 6l12 12" />
                : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          background: "var(--color-cream)",
          borderTop: "1px solid var(--color-border)",
          padding: "1rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.125rem",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "0.75rem 0",
                borderBottom: "1px solid var(--color-cream-dark)",
                fontSize: "0.95rem",
                fontWeight: pathname.startsWith(link.href) ? 600 : 400,
                color: pathname.startsWith(link.href) ? "var(--color-primary)" : "var(--color-charcoal)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ marginTop: "1rem", display: "flex", gap: "0.75rem" }}>
            <Link href="/dashboard" className="btn btn-ghost btn-sm" onClick={() => setMenuOpen(false)}>Logga in</Link>
            <Link href="/klubbar" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>Hitta klubb</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          #nav-cta { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}

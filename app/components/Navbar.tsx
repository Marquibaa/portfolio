"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "var(--color-canvas)",
        borderBottom: scrolled
          ? "1px solid var(--color-hairline-soft)"
          : "1px solid transparent",
        transition: "border-color 0.25s",
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 var(--space-xxl)",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-xl)",
        }}
      >
        {/* Wordmark */}
        <Link
          href="#hero"
          style={{
            fontWeight: 800,
            fontSize: "1.1rem",
            color: "var(--color-ink-deep)",
            textDecoration: "none",
            letterSpacing: "-0.03em",
            flexShrink: 0,
          }}
        >
          gabriel<span style={{ color: "var(--color-primary)" }}>.</span>
        </Link>

        {/* Desktop pill-tab nav */}
        <ul
          className="nav-desktop"
          style={{
            display: "flex",
            gap: "var(--space-xs)",
            listStyle: "none",
            alignItems: "center",
          }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid var(--color-hairline)",
                  color: "var(--color-ink)",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  letterSpacing: "-0.14px",
                  background: "var(--color-canvas)",
                  transition: "background 0.15s, border-color 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "var(--color-ink-deep)";
                  el.style.borderColor = "var(--color-ink-deep)";
                  el.style.color = "var(--color-canvas)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "var(--color-canvas)";
                  el.style.borderColor = "var(--color-hairline)";
                  el.style.color = "var(--color-ink)";
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume CTA — cobalt pill (buy-cta pattern) */}
        <a
          href="/Gabriel-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-desktop"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "10px 22px",
            borderRadius: "var(--radius-full)",
            background: "var(--color-primary)",
            color: "var(--color-on-primary)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 700,
            letterSpacing: "-0.14px",
            flexShrink: 0,
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-primary-deep)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-primary)")}
        >
          Resume
        </a>

        {/* Mobile hamburger */}
        <button
          className="nav-mobile-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          style={{
            background: "none",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-lg)",
            cursor: "pointer",
            padding: "8px 10px",
            color: "var(--color-ink-deep)",
            display: "none",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="3" y1="5.5" x2="17" y2="5.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <line x1="3" y1="14.5" x2="17" y2="14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            background: "var(--color-canvas)",
            borderTop: "1px solid var(--color-hairline-soft)",
            padding: "var(--space-xl) var(--space-xxl) var(--space-xxl)",
            display: "none",
          }}
        >
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-xs)" }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "12px 16px",
                    borderRadius: "var(--radius-lg)",
                    color: "var(--color-ink-deep)",
                    textDecoration: "none",
                    fontSize: "1rem",
                    fontWeight: 600,
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ marginTop: "var(--space-md)" }}>
              <a
                href="/Gabriel-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "inline-flex",
                  padding: "12px 28px",
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                }}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
        @media (max-width: 768px) {
          .nav-mobile-menu { display: block !important; }
        }
      `}</style>
    </header>
  );
}

"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--color-canvas)",
        borderTop: "1px solid var(--color-hairline-soft)",
        padding: "var(--space-xl) var(--space-xxl)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "var(--space-base)",
          flexWrap: "wrap",
        }}
      >
        {/* Wordmark */}
        <p
          style={{
            fontWeight: 800,
            fontSize: "1rem",
            color: "var(--color-ink-deep)",
            letterSpacing: "-0.03em",
          }}
        >
          gabriel<span style={{ color: "var(--color-primary)" }}>.</span>
        </p>

        {/* Copyright */}
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--color-stone)",
            fontFamily: "var(--font-mono)",
          }}
        >
          © {year} Gabriel Marchiori de Almeida
        </p>

        {/* Links */}
        <div style={{ display: "flex", gap: "var(--space-xl)" }}>
          {[
            { label: "GitHub", href: "https://github.com/Marquibaa" },
            { label: "LinkedIn", href: "https://linkedin.com/in/gabrielmarchiori" },
            { label: "Email", href: "mailto:gabrielmarc6@gmail.com" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--color-steel)",
                textDecoration: "none",
                letterSpacing: "-0.14px",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-primary)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--color-steel)")}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

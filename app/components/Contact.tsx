"use client";

const socials = [
  {
    label: "LinkedIn",
    handle: "in/gabrielmarchiori",
    href: "https://linkedin.com/in/gabrielmarchiori",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "github.com/Marquibaa",
    href: "https://github.com/Marquibaa",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 007.86 10.94c.57.1.78-.25.78-.55v-1.93c-3.19.69-3.86-1.54-3.86-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.27-5.23-5.67 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.93 10.93 0 015.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "gabrielmarc6@gmail.com",
    href: "mailto:gabrielmarc6@gmail.com",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="2,4 12,13 22,4" />
      </svg>
    ),
  },
  {
    label: "Phone",
    handle: "+1 (813) 360-8615",
    href: "tel:+18133608615",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.91a16 16 0 006.18 6.18l1.28-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "var(--space-hero) var(--space-xxl)",
        background: "var(--color-surface-soft)",
        borderTop: "1px solid var(--color-hairline-soft)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <p
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "var(--color-primary)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "var(--space-base)",
          }}
        >
          Contact
        </p>

        {/* card-promo-strip style: dark full-width card */}
        <div
          style={{
            background: "var(--color-ink-deep)",
            borderRadius: "var(--radius-xxxl)",
            padding: "var(--space-section)",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "var(--space-section)",
            alignItems: "center",
          }}
          className="contact-grid"
        >
          {/* Left — headline + CTA */}
          <div>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
                fontWeight: 500,
                letterSpacing: "-0.03em",
                lineHeight: 1.17,
                color: "var(--color-canvas)",
                marginBottom: "var(--space-xl)",
              }}
            >
              Want to work
              <br />
              <span style={{ fontWeight: 800 }}>on something cool?</span>
            </h2>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.65)",
                maxWidth: "380px",
                marginBottom: "var(--space-xxxl)",
              }}
            >
              Whether it&apos;s an internship, a side project, or just swapping ideas about
              AI, I&apos;m always down to talk. Shoot me a message.
            </p>

            {/* Cobalt buy-CTA pill */}
            <a
              href="mailto:gabrielmarc6@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-xs)",
                padding: "14px 30px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-primary)",
                color: "var(--color-on-primary)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "-0.14px",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-primary-deep)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-primary)")}
            >
              Say hello
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Right — social card tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "var(--space-md)" }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") || s.href.startsWith("tel") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-md)",
                  padding: "var(--space-xl)",
                  borderRadius: "var(--radius-xxl)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.06)",
                  textDecoration: "none",
                  color: "var(--color-canvas)",
                  transition: "background 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(255,255,255,0.12)";
                  el.style.borderColor = "rgba(255,255,255,0.25)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(255,255,255,0.06)";
                  el.style.borderColor = "rgba(255,255,255,0.12)";
                }}
              >
                <span style={{ color: "rgba(255,255,255,0.7)" }}>{s.icon}</span>
                <div>
                  <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--color-canvas)", marginBottom: "2px" }}>
                    {s.label}
                  </p>
                  <p
                    style={{
                      fontSize: "0.72rem",
                      color: "rgba(255,255,255,0.5)",
                      fontFamily: "var(--font-mono)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s.handle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            padding: var(--space-xxl) !important;
          }
        }
      `}</style>
    </section>
  );
}

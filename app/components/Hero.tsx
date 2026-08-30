"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "var(--color-canvas)",
        padding: "0 var(--space-xxl)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Soft cobalt background wash — Meta's translucent tint approach */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(0,100,224,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "var(--space-section)",
          alignItems: "center",
          paddingTop: "80px",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left — copy */}
        <div style={{ maxWidth: "600px" }}>
          {/* Eyebrow label */}
          <p
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "var(--space-xs)",
              padding: "6px 14px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-hairline)",
              background: "var(--color-surface-soft)",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "var(--color-steel)",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              marginBottom: "var(--space-xxl)",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "var(--radius-circle)",
                background: "var(--color-success)",
                display: "inline-block",
              }}
            />
            Open to opportunities · Tampa, FL
          </p>

          {/* Hero display — Meta hero-display scale: 64px / 500 */}
          <h1
            style={{
              fontSize: "clamp(2.8rem, 6vw, 4rem)",
              fontWeight: 500,
              lineHeight: 1.16,
              letterSpacing: "-0.03em",
              color: "var(--color-ink-deep)",
              marginBottom: "var(--space-xl)",
            }}
          >
            Hi, I'm Gabriel
            <span style={{ color: "var(--color-primary)" }}>.</span>
            <br />
            I build things
            <br />
            <span
              style={{
                color: "var(--color-primary)",
                fontWeight: 800,
              }}
            >
              and I love what I do.
            </span>
          </h1>

          {/* Subtitle — subtitle-md: 18px / 400 */}
          <p
            style={{
              fontSize: "1.125rem",
              fontWeight: 400,
              lineHeight: 1.44,
              color: "var(--color-steel)",
              marginBottom: "var(--space-xxxl)",
              maxWidth: "480px",
            }}
          >
            CS student at USF. Spent last summer at{" "}
            <strong style={{ color: "var(--color-ink)", fontWeight: 700 }}>
              BTG Pactual
            </strong>{" "}
            in São Paulo building AI tools, dashboards, and internal platforms with a small team of interns.
          </p>

          {/* Dual CTA — Meta's hero dual-CTA pattern */}
          <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
            {/* Primary black pill */}
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-xs)",
                padding: "14px 30px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-ink-button)",
                color: "var(--color-on-ink-button)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "-0.14px",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-charcoal)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--color-ink-button)")}
            >
              View my work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            {/* Secondary outlined pill */}
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 28px",
                borderRadius: "var(--radius-full)",
                border: "2px solid var(--color-ink-deep)",
                background: "transparent",
                color: "var(--color-ink-deep)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "-0.14px",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(10,19,23,0.05)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "transparent";
              }}
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Right — photo in Meta card-feature style: xxxl rounding */}
        <div
          className="hero-photo"
          style={{
            position: "relative",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "clamp(240px, 26vw, 340px)",
              height: "clamp(240px, 26vw, 340px)",
              borderRadius: "var(--radius-xxxl)",
              overflow: "hidden",
              border: "1px solid var(--color-hairline-soft)",
              background: "var(--color-surface-soft)",
              position: "relative",
            }}
          >
            <Image
              src="/gabriel.jpg"
              alt="Gabriel Marchiori"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              priority
              sizes="(max-width: 768px) 0px, 340px"
            />
          </div>

          {/* Floating stat chip — Meta badge style */}
          <div
            style={{
              position: "absolute",
              bottom: "-16px",
              left: "-20px",
              background: "var(--color-canvas)",
              border: "1px solid var(--color-hairline-soft)",
              borderRadius: "var(--radius-xl)",
              padding: "12px 16px",
              boxShadow: "rgba(20,22,26,0.3) 0px 1px 4px 0px",
              display: "flex",
              alignItems: "center",
              gap: "var(--space-sm)",
            }}
          >
            <Image
              src="/Logo_BTGPactual_positiva.svg"
              alt="BTG Pactual"
              width={72}
              height={24}
              style={{ objectFit: "contain", display: "block" }}
            />
            <p style={{ fontSize: "0.7rem", color: "var(--color-steel)", lineHeight: 1.2, borderLeft: "1px solid var(--color-hairline)", paddingLeft: "var(--space-sm)" }}>Summer '26 Intern</p>
          </div>


        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-top: 100px !important;
            padding-bottom: 60px !important;
          }
          .hero-photo { display: none; }
        }
      `}</style>
    </section>
  );
}

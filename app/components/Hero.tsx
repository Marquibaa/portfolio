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
            Hi, I&apos;m Gabriel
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

          <div className="hero-actions">
            <a href="#projects" className="hero-primary">
              View my work
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#contact">Get in touch</a>
            <a href="/Gabriel-Resume.pdf" download="Gabriel-Marchiori-Resume.pdf">
              Download resume
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
              </svg>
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
            <p style={{ fontSize: "0.7rem", color: "var(--color-steel)", lineHeight: 1.2, borderLeft: "1px solid var(--color-hairline)", paddingLeft: "var(--space-sm)" }}>Summer &apos;26 Intern</p>
          </div>


        </div>
      </div>

      <style>{`
        .hero-actions {
          container-type: inline-size;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
        }
        .hero-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-xs);
          padding: 12px 28px;
          border: 2px solid var(--color-ink-deep);
          border-radius: var(--radius-full);
          color: var(--color-ink-deep);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 700;
          line-height: 1.43;
          letter-spacing: -0.14px;
          transition: background 0.15s;
        }
        .hero-actions a:hover { background: rgba(10,19,23,0.05); }
        .hero-actions .hero-primary {
          padding: 14px 30px;
          border: 0;
          color: var(--color-on-ink-button);
          background: var(--color-ink-button);
        }
        .hero-actions .hero-primary:hover { background: var(--color-charcoal); }
        .hero-actions a[download] {
          padding: 10px 22px;
          border-color: rgba(10,19,23,0.12);
        }
        @container (max-width: 550px) {
          .hero-actions a:not([download]) {
            flex: 1 0 auto;
            padding-inline: var(--space-base);
          }
          .hero-actions a[download] { flex-basis: 100%; }
        }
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

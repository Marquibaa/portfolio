"use client";

type LeadershipItem = {
  org: string;
  role: string;
  period: string;
  bullets: string[];
  emoji: string;
  current: boolean;
};

const leadership: LeadershipItem[] = [
  {
    org: "SHPE USF",
    role: "Director of Technology",
    period: "Feb 2026 – Present",
    current: true,
    emoji: "⚡",
    bullets: [
      "Organized Hackabull VII, the largest student hackathon in Tampa, with 500+ pre-registrations secured one month before launch.",
      "Responsible for all technology, software, and web operations of the organization, with an ongoing objective of teaching technical and digital skills to event participants.",
    ],
  },
  {
    org: "ACM USF",
    role: "Software Lead",
    period: "Oct 2025 – Jun 2026",
    current: false,
    emoji: "⚙",
    bullets: [
      "Coordinated and guided project teams to ensure effective task delegation, version control, and code review practices across the club's active projects.",
      "Led a team of developers to design, maintain, and continuously improve club-facing software systems and applications.",
    ],
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      style={{
        padding: "var(--space-hero) var(--space-xxl)",
        background: "var(--color-canvas)",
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
          Leadership
        </p>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
            fontWeight: 500,
            letterSpacing: "-0.03em",
            lineHeight: 1.17,
            color: "var(--color-ink-deep)",
            marginBottom: "var(--space-section)",
          }}
        >
          Community & clubs
        </h2>

        {/* why-buy-tile pattern: 2-column grid of feature tiles */}
        <div
          className="leadership-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-xl)",
          }}
        >
          {leadership.map((item) => (
            <article
              key={item.org}
              style={{
                padding: "var(--space-xxl) var(--space-xl)",
                borderRadius: "var(--radius-xxxl)",
                border: "1px solid var(--color-hairline-soft)",
                background: "var(--color-canvas)",
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "rgba(20,22,26,0.1) 0px 4px 16px 0px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  gap: "var(--space-base)",
                  alignItems: "flex-start",
                  marginBottom: "var(--space-xl)",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "var(--radius-xl)",
                    border: "1px solid var(--color-hairline-soft)",
                    background: "var(--color-surface-soft)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    flexShrink: 0,
                  }}
                >
                  {item.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)", marginBottom: "3px", flexWrap: "wrap" }}>
                    <p
                      style={{
                        fontSize: "1.125rem",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: "var(--color-ink-deep)",
                      }}
                    >
                      {item.org}
                    </p>
                    {item.current && (
                      <span
                        style={{
                          padding: "3px 10px",
                          borderRadius: "var(--radius-full)",
                          background: "rgba(49,162,76,0.1)",
                          border: "1px solid rgba(49,162,76,0.25)",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "var(--color-success)",
                          letterSpacing: "0.02em",
                        }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-primary)", marginBottom: "2px" }}>
                    {item.role}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.775rem",
                      color: "var(--color-stone)",
                    }}
                  >
                    {item.period}
                  </p>
                </div>
              </div>

              {/* Bullets */}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
                {item.bullets.map((b, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: "var(--space-md)",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      color: "var(--color-steel)",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "var(--radius-circle)",
                        background: "var(--color-primary)",
                        flexShrink: 0,
                        marginTop: "8px",
                      }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .leadership-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

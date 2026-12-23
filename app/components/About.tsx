"use client";

const skills = {
  Languages: ["Python", "TypeScript", "JavaScript", "C", "C++", "Solidity", "PHP"],
  "Frameworks & Tools": ["Next.js", "React", "Mastra", "Docker", "Kubernetes", "WordPress"],
  "Cloud & DevOps": ["AWS", "Azure DevOps", "Git"],
  Databases: ["PostgreSQL"],
};

const stats = [
  { value: "3+", label: "AI platforms shipped" },
  { value: "500+", label: "Hackathon registrations" },
  { value: "3", label: "languages spoken" },
  { value: "USF", label: "Computer Science, Spring '28" },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "var(--space-hero) var(--space-xxl)",
        background: "var(--color-surface-soft)",
        borderTop: "1px solid var(--color-hairline-soft)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Section eyebrow */}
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
          About
        </p>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "var(--space-section)",
            alignItems: "start",
          }}
        >
          {/* Left — bio */}
          <div>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.17,
                letterSpacing: "-0.03em",
                color: "var(--color-ink-deep)",
                marginBottom: "var(--space-xxl)",
              }}
            >
              I just like
              <br />
              <span style={{ color: "var(--color-primary)", fontWeight: 800 }}>
                building stuff.
              </span>
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-base)",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--color-steel)",
                marginBottom: "var(--space-xxl)",
              }}
            >
              <p>
                I&apos;m Gabriel, a CS student at{" "}
                <strong style={{ color: "var(--color-ink)", fontWeight: 700 }}>
                  USF
                </strong>{" "}
                graduating Spring 2028. I grew up in Brazil, moved to Tampa, and
                somehow ended up spending most of my time writing code and figuring out
                how AI systems fit together.
              </p>
              <p>
                Last summer I was a tech intern at{" "}
                <strong style={{ color: "var(--color-ink)", fontWeight: 700 }}>
                  BTG Pactual
                </strong>{" "}
                in São Paulo. In three months our intern team shipped an AI agent testing
                platform, a financial advisor dashboard, and an internal newsletter site.
                It was a lot. And a lot of fun.
              </p>
              <p>
                On campus I run tech for SHPE USF and help put together Hackabull, Tampa&apos;s
                biggest student hackathon. I like teaching, I care about clean code, and
                I think most things worth doing are worth shipping quickly.
              </p>
            </div>

            {/* Stats — Meta card-icon-feature style */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "var(--space-base)",
              }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  style={{
                    padding: "var(--space-xl)",
                    borderRadius: "var(--radius-xl)",
                    border: "1px solid var(--color-hairline-soft)",
                    background: "var(--color-canvas)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "2rem",
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      color: "var(--color-ink-deep)",
                      marginBottom: "4px",
                    }}
                  >
                    {s.value}
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "var(--color-stone)", fontWeight: 500 }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — skills card-product-feature style */}
          <div
            style={{
              background: "var(--color-canvas)",
              borderRadius: "var(--radius-xxxl)",
              border: "1px solid var(--color-hairline-soft)",
              padding: "var(--space-xxl)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-xxl)",
            }}
          >
            <p
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "var(--color-ink-deep)",
                letterSpacing: "-0.01em",
              }}
            >
              Skills & Tech
            </p>

            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--color-stone)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginBottom: "var(--space-sm)",
                  }}
                >
                  {category}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
                  {items.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "var(--radius-full)",
                        border: "1px solid var(--color-hairline)",
                        background: "var(--color-canvas)",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: "var(--color-ink)",
                        letterSpacing: "-0.14px",
                        cursor: "default",
                        transition: "background 0.15s, border-color 0.15s, color 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "var(--color-ink-deep)";
                        el.style.borderColor = "var(--color-ink-deep)";
                        el.style.color = "var(--color-canvas)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "var(--color-canvas)";
                        el.style.borderColor = "var(--color-hairline)";
                        el.style.color = "var(--color-ink)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

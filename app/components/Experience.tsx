"use client";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  isMain?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    company: "University of South Florida",
    role: "Events Crew",
    period: "Nov 2026 – Present",
    location: "Tampa, FL",
    bullets: [
      "Follow setup sheets to arrange furniture for each event and reset rooms afterward.",
      "Handle on-site requests from organizers and attendees, resolving logistical issues during events.",
    ],
    tags: ["Event Setup", "Logistics", "On-site Support"],
  },
  {
    company: "BTG Pactual",
    role: "Summer Tech Intern",
    period: "Jun 2026 – Aug 2026",
    location: "São Paulo, Brazil",
    isMain: true,
    bullets: [
      "Built a financial advisor dashboard platform using Mastra and Next.js, enabling advisors to view client portfolios, assets, and AI-generated insights powered by an agentic AI system.",
      "Co-developed a TypeScript-based homologation platform with a team of interns that enables developers to test agent prompts and tools, accelerating validation and deployment for AI agents.",
      "Planned and produced a full-stack internal newsletter website focused on archiving and exposing collaborators' deliveries and performance across the company.",
    ],
    tags: ["Next.js", "Mastra", "TypeScript", "PostgreSQL", "AI Agents"],
  },
];

const projects: ExperienceItem[] = [
  {
    company: "Agent Laboratory",
    role: "Project at BTG Pactual",
    period: "Jul 2026",
    location: "São Paulo, Brazil",
    bullets: [
      "Developed a full-stack homologation platform using Next.js, Mastra, and PostgreSQL that enabled developers to test, log, and debug multi-agent conversations involving AI agents, tools, and workflows.",
      "Implemented a custom evaluation system allowing the team to use and share custom evaluators, AI agents, prompt datasets, and logs. It improved development speed and made the evidence collection process way less painful.",
    ],
    tags: ["Next.js", "Mastra", "PostgreSQL", "Multi-Agent"],
  },
  {
    company: "Newspaper Pactual",
    role: "Project at BTG Pactual",
    period: "Aug 2026",
    location: "São Paulo, Brazil",
    bullets: [
      "Deployed a full-stack WordPress website with custom PHP themes and plugins focused on empowering collaborators to publish their work and projects.",
      "Planned end-to-end infrastructure for scalable content delivery. Held daily meetings with Infrastructure, Sec&DevOps, and Database teams to ensure on-schedule delivery.",
      "Mounted Docker and Kubernetes AWS containers to fit WordPress structures in the Azure pipeline and deploy structure of the bank.",
    ],
    tags: ["WordPress", "PHP", "Docker", "Kubernetes", "AWS", "Azure DevOps"],
  },
];

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <article
      className="p-(--space-xl)! md:p-(--space-xxl)!"
      style={{
        background: "var(--color-canvas)",
        borderRadius: "var(--radius-xxxl)",
        border: "1px solid var(--color-hairline-soft)",
        transition: "box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "rgba(20,22,26,0.12) 0px 4px 16px 0px";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Header */}
      <div
        className="flex-col md:flex-row"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "var(--space-base)",
          flexWrap: "wrap",
          marginBottom: "var(--space-xl)",
          paddingBottom: "var(--space-xl)",
          borderBottom: "1px solid var(--color-hairline-soft)",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--color-ink-deep)",
              marginBottom: "4px",
            }}
          >
            {item.company}
          </p>
          <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--color-primary)" }}>
            {item.role}
          </p>
        </div>
        <div className="md:text-right">
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
              color: "var(--color-steel)",
              fontWeight: 400,
              marginBottom: "2px",
            }}
          >
            {item.period}
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--color-stone)" }}>
            {item.location}
          </p>
        </div>
      </div>

      {/* Bullets */}
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-md)",
          marginBottom: "var(--space-xl)",
        }}
      >
        {item.bullets.map((b, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              gap: "var(--space-md)",
              fontSize: "0.9375rem",
              lineHeight: 1.6,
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

      {/* Tags — pill-tab pattern */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
        {item.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "5px 12px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-hairline)",
              background: "var(--color-surface-soft)",
              fontSize: "0.775rem",
              fontWeight: 700,
              color: "var(--color-charcoal)",
              letterSpacing: "-0.14px",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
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
          Experience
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
          Where I&apos;ve worked
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-base)", marginBottom: "var(--space-section)" }}>
          {experiences.map((exp) => (
            <ExperienceCard key={exp.company + exp.role} item={exp} />
          ))}
        </div>

        {/* Projects subsection */}
        <p
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "var(--color-stone)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "var(--space-xl)",
          }}
        >
          Projects within BTG Pactual
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-base)" }}>
          {projects.map((proj) => (
            <ExperienceCard key={proj.company + proj.role} item={proj} />
          ))}
        </div>
      </div>
    </section>
  );
}

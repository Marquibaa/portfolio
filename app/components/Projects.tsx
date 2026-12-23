"use client";

import Image from "next/image";
import spotAtWork from "@/app/assets/spotatwork.png";
import agentLab from "@/app/assets/agent_lab.jpg";
import roboticArm from "@/app/assets/robotic_arm.jpg";
import thisPortfolio from "@/app/assets/this_portfolio.png";
import rentEscrow from "@/app/assets/rentescrow.png"
import snakecm from "@/app/assets/snakecm.webp"

type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  imagePlaceholder: string;
  imageAlt?: string;
  imageUrl?: string;
  imageSrc?: Parameters<typeof Image>[0]["src"];
  imageContain?: boolean;
};

const projects: Project[] = [
  {
    title: "spotat.work",
    description:
      "At Knight Hacks 2026, my team built a dashboard for NextEra’s Spot challenge. Operators can replay simulated inspections, trace alerts to sensors on a 3D model of Spot, and see what to check next.",
    tags: ["Hackathon", "React", "Three.js", "FastAPI", "scikit-learn"],
    liveUrl: "https://spotat.work/",
    repoUrl: "https://github.com/Monisha-Repos/spot-mission-dashboard",
    imagePlaceholder: "spotat.work",
    imageAlt: "3D model of Spot with its inspection camera and lidar scanner",
    imageSrc: spotAtWork,
  },
  {
    title: "Agent Laboratory",
    description:
      "Full-stack AI homologation platform for testing, logging, and debugging multi-agent conversations. Built with Next.js, Mastra, and PostgreSQL for the BTG Pactual AI team.",
    tags: ["Next.js", "Mastra", "PostgreSQL", "TypeScript"],
    liveUrl: null,
    repoUrl: null,
    imagePlaceholder: "Agent Lab",
    imageSrc: agentLab,
  },
  {
    title: "Financial Advisor Dashboard",
    description:
      "Agentic AI dashboard enabling financial advisors to view client portfolios, assets, and AI-generated insights. Built with Mastra and Next.js during the BTG Pactual onboarding project.",
    tags: ["Next.js", "Mastra", "AI Agents", "TypeScript"],
    liveUrl: null,
    repoUrl: null,
    imagePlaceholder: "FA Dashboard",
    imageUrl: "/Logo_BTGPactual_positiva.svg",
    imageContain: true,
  },
  {
    title: "Newspaper Pactual",
    description:
      "Internal digital newsletter for BTG Pactual. Full-stack WordPress site with custom PHP themes and plugins, running on Docker + Kubernetes on AWS inside Azure DevOps pipelines.",
    tags: ["WordPress", "PHP", "Docker", "Kubernetes", "AWS"],
    liveUrl: null,
    repoUrl: null,
    imagePlaceholder: "Newspaper Pactual",
    imageUrl: "/Logo_BTGPactual_positiva.svg",
    imageContain: true,
  },
  {
    title: "This portfolio",
    description:
      "This online portfolio was made to display my experiecens and persona, built with Next.js + React framework. Deployed with GitHub pages.",
    tags: ["Next.js", "Typescript"],
    liveUrl: null,
    repoUrl: "https://github.com/Marquibaa/portfolio",
    imagePlaceholder: "Portfolio",
    imageSrc: thisPortfolio,
  },
  {
    title: "Robotic Arm",
    description:
      "Built in collaboration with ACM - Association of Computer Machinery, this project used Python AI libraries to communicate the real position of the user's arm to an Arduino, moving the 3d printed parts accordingly.",
    tags: ["Python", "Arduino", "Machine Learning"],
    liveUrl: null,
    repoUrl: "https://github.com/acmatusf/Fall-2025-ACM-Project-Hub",
    imagePlaceholder: "Robotic Arm",
    imageSrc: roboticArm,
  },
  {
    title: "Rent Escrow",
    description:
      "Before any transaction happens, the platform runs a Security Shield check powered by GoPlus to evaluate wallet risk. Once approved, funds are held in escrow and designed to preserve value through a guaranteed 3% yield mechanism during the holding period.",
    tags: ["Financial", "Solidity", "Python", "Hackathon", "Typescript"],
    liveUrl: null,
    repoUrl: "https://devpost.com/software/rentescrow",
    imagePlaceholder: "Robotic Arm",
    imageSrc: rentEscrow,
  },
  {
    title: "snAkeCM",
    description:
      "In this project, we built our own version of the classic Snake game using Python. However, rather than simply recreating Snake, we’re challenging ourselves to add new, member-suggested twists like walls that switch between being barriers and open paths to make the game more interesting.",
    tags: ["Game Development", "Pygame", "Python"],
    liveUrl: null,
    repoUrl: "https://github.com/acmatusf/Spring-2025-ACM-Project-Hub",
    imagePlaceholder: "snAkeCM",
    imageSrc: snakecm,
  }
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        background: "var(--color-canvas)",
        borderRadius: "var(--radius-xxxl)",
        border: "1px solid var(--color-hairline-soft)",
        overflow: "hidden",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "rgba(20,22,26,0.14) 0px 4px 20px 0px";
        el.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Image area — card-feature-photo pattern */}
      <div
        style={{
          width: "100%",
          minHeight: "200px",
          aspectRatio: "16 / 9",
          background: "var(--color-surface-soft)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {project.imageSrc || project.imageUrl ? (
          <Image
            src={project.imageSrc ?? project.imageUrl!}
            alt={project.imageAlt ?? project.title}
            fill
            style={{ objectFit: project.imageContain ? "contain" : "cover", padding: project.imageContain ? "24px" : undefined }}
            sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) 46vw, (max-width: 1279px) 31vw, 302px"
          />
        ) : (
          <>
            {/* Placeholder with subtle grid */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(var(--color-hairline-soft) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline-soft) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                opacity: 0.7,
              }}
            />
            <div style={{ position: "relative", textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--color-stone)",
                  letterSpacing: "0.08em",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                [ image placeholder ]
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  color: "var(--color-steel)",
                }}
              >
                {project.imagePlaceholder}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div
        className="p-(--space-xl)! md:p-(--space-xxl)!"
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--color-ink-deep)",
            marginBottom: "var(--space-xs)",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: "0.875rem",
            lineHeight: 1.65,
            color: "var(--color-steel)",
            flex: 1,
            marginBottom: "var(--space-xl)",
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)", marginBottom: "var(--space-xl)" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                border: "1px solid var(--color-hairline)",
                background: "var(--color-surface-soft)",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--color-charcoal)",
                letterSpacing: "-0.14px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links row */}
        <div className="max-md:[&>a]:min-h-11" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)", borderTop: "1px solid var(--color-hairline-soft)", paddingTop: "var(--space-lg)" }}>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              aria-label={`View code for ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--color-primary)",
                textDecoration: "none",
                letterSpacing: "-0.14px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 007.86 10.94c.57.1.78-.25.78-.55v-1.93c-3.19.69-3.86-1.54-3.86-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.27-5.23-5.67 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.93 10.93 0 015.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
              </svg>
              View code
            </a>
          ) : (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "var(--color-stone)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 007.86 10.94c.57.1.78-.25.78-.55v-1.93c-3.19.69-3.86-1.54-3.86-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.55-.29-5.23-1.27-5.23-5.67 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.93 10.93 0 015.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
              </svg>
              Private
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              aria-label={`Live demo of ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--color-primary)",
                textDecoration: "none",
                letterSpacing: "-0.14px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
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
          Projects
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "var(--space-section)",
            gap: "var(--space-base)",
            flexWrap: "wrap",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.17,
              color: "var(--color-ink-deep)",
            }}
          >
            Things I&apos;ve built
          </h2>
          <a
            href="https://github.com/Marquibaa"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 22px",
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
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(10,19,23,0.05)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
          >
            All on GitHub
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          style={{ gap: "var(--space-xl)" }}
        >
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

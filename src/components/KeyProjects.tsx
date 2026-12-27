"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type TopProject = {
  name: string;
  tags: [string, string];
  image: string;
  stat: { value: string; label: string };
  caseStudy?: string;
  href?: string;
};

type OtherProject = {
  name: string;
  tags: [string, string];
  desc: string;
  stack: string;
};

const TOP: TopProject[] = [
  {
    name: "Omidnetcare EMR",
    tags: ["Healthcare", "AI"],
    image: "/work/omidnetcare.jpg",
    stat: { value: "5K+", label: "daily active users" },
    caseStudy: "omidnetcare-emr",
  },
  {
    name: "AuraSolveAI",
    tags: ["Voice AI", "SaaS"],
    image: "/work/aurasolveai.jpg",
    stat: { value: "4", label: "AI products, one bill" },
    caseStudy: "aurasolveai-voice-ai",
  },
  {
    name: "Hello Doorstep",
    tags: ["Proptech", "Serverless"],
    image: "/work/hello-doorstep.jpg",
    stat: { value: "70+", label: "Texas communities" },
    href: "https://www.hello-doorstep.com",
  },
];

const OTHER: OtherProject[] = [
  {
    name: "University TA Agent",
    tags: ["AI agents", "Edtech"],
    desc: "Modular skill-registry, router and executor pattern with RAG-based Q&A, auto-grading and Zod-validated tool schemas.",
    stack: "NestJS · pgvector · BullMQ · Claude API",
  },
  {
    name: "Async Video Analysis Pipeline",
    tags: ["ML infrastructure", "Video"],
    desc: "NestJS worker on AWS ECS Fargate and SQS with the Claude Batch API — multimodal RAG using Whisper transcription and Gemini embeddings.",
    stack: "ECS Fargate · SQS · Claude Batch · Whisper · pgvector",
  },
  {
    name: "Research Agent",
    tags: ["AI agents", "Research"],
    desc: "GPT-4 research platform with MongoDB Atlas, PDF export, query classification and external search routing.",
    stack: "NestJS · GPT-4 · MongoDB Atlas",
  },
  {
    name: "Alti Assistant",
    tags: ["AI assistant", "GCP"],
    desc: "Multi-service AI assistant on GCP with Docker — LLMs, vector search, agentic tool integrations and Cloud Run CI/CD.",
    stack: "GCP · Cloud Run · Docker · Vector search",
  },
  {
    name: "Taskco",
    tags: ["Multi-tenant SaaS", "DevOps"],
    desc: "Multi-tenant SaaS — NestJS API, Next.js frontend, Docker, Kubernetes and Nginx, with full CI/CD and containerised deployment.",
    stack: "NestJS · Next.js · Kubernetes · Nginx",
  },
];

function Tags({ tags }: { tags: [string, string] }) {
  return (
    <p className="kp-tags">
      {tags[0]}
      <span aria-hidden="true" />
      {tags[1]}
    </p>
  );
}

function Laurel({ flip }: { flip?: boolean }) {
  return (
    <svg
      width="18"
      height="46"
      viewBox="0 0 18 46"
      aria-hidden="true"
      style={{ flex: "none", transform: flip ? "scaleX(-1)" : undefined, color: "var(--dim)" }}
    >
      <path d="M13 44C5 37 3 25 6 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {[38, 31, 24, 17, 10].map((y, i) => (
        <g key={y} fill="currentColor" opacity={0.75}>
          <ellipse cx={i < 2 ? 5.5 : 3.6} cy={y} rx="2" ry="4.2" transform={`rotate(-38 ${i < 2 ? 5.5 : 3.6} ${y})`} />
          <ellipse cx={i < 2 ? 12 : 10.4} cy={y - 2.5} rx="1.8" ry="3.8" transform={`rotate(40 ${i < 2 ? 12 : 10.4} ${y - 2.5})`} />
        </g>
      ))}
    </svg>
  );
}

function Card({ p, index, total }: { p: TopProject; index: number; total: number }) {
  const title = p.caseStudy ? (
    <Link href={`/work/${p.caseStudy}`} className="kp-link">
      {p.name}
    </Link>
  ) : p.href ? (
    <a href={p.href} target="_blank" rel="noopener" className="kp-link">
      {p.name}
      <span aria-hidden="true" style={{ fontSize: "0.6em", marginLeft: 6, color: "var(--dim)" }}>↗</span>
    </a>
  ) : (
    p.name
  );

  return (
    <article className="kp-card" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${total}: ${p.name}`}>
      <div className="kp-media">
        <Image
          src={p.image}
          alt={`${p.name} — live product`}
          fill
          sizes="(max-width: 640px) 86vw, (max-width: 1000px) 46vw, 31vw"
          style={{ objectFit: "cover", objectPosition: "top center" }}
        />
        {p.caseStudy && <span className="kp-badge">Case study →</span>}
      </div>

      <div className="kp-foot">
        <div style={{ minWidth: 0 }}>
          <Tags tags={p.tags} />
          <h3 style={{ fontSize: "clamp(22px,2vw,27px)", margin: 0, lineHeight: 1.1 }}>{title}</h3>
        </div>
        <div className="kp-stat">
          <Laurel />
          <div style={{ textAlign: "center" }}>
            <p className="tnum" style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 24, lineHeight: 1 }}>
              {p.stat.value}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: 1.3, color: "var(--dim)", maxWidth: 96 }}>
              {p.stat.label}
            </p>
          </div>
          <Laurel flip />
        </div>
      </div>
    </article>
  );
}

export default function KeyProjects() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [showOther, setShowOther] = useState(false);

  // One "page" is however many whole cards fit in the track at the current width.
  const metrics = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const perView = Math.max(1, Math.floor((el.clientWidth + gap + 1) / (card.offsetWidth + gap)));
    const step = perView * (card.offsetWidth + gap);
    const max = el.scrollWidth - el.clientWidth;
    return { el, step, max, count: Math.ceil((TOP.length - perView) / perView) + 1 };
  }, []);

  const sync = useCallback(() => {
    const m = metrics();
    if (!m) return;
    setPages(m.count);
    setPage(m.el.scrollLeft >= m.max - 2 ? m.count - 1 : Math.round(m.el.scrollLeft / m.step));
  }, [metrics]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    };
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    sync();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [sync]);

  const goTo = (i: number) => {
    const m = metrics();
    if (!m) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.el.scrollTo({ left: Math.min(Math.max(0, i) * m.step, m.max), behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="projects"
      aria-labelledby="h-proj"
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "clamp(56px,9vw,110px) clamp(14px,4vw,28px) 0",
      }}
    >
      <div className="kp-head">
        <p
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            margin: "10px 0 0",
            fontSize: 12,
            letterSpacing: ".06em",
            textTransform: "uppercase",
            color: "var(--dim)",
          }}
        >
          <span style={{ width: 7, height: 7, background: "var(--steel)" }} />
          Selected work
        </p>
        <h2 id="h-proj" style={{ fontSize: "clamp(34px,4.6vw,60px)", lineHeight: 1.02, margin: 0 }}>
          <span style={{ display: "block", color: "var(--dim)" }}>Projects we&rsquo;re</span>
          proud of.
        </h2>
      </div>

      <Reveal>
        <div
          ref={track}
          className="kp-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Top projects"
          tabIndex={pages > 1 ? 0 : undefined}
        >
          {TOP.map((p, i) => (
            <Card key={p.name} p={p} index={i} total={TOP.length} />
          ))}
        </div>
      </Reveal>

      <div className="kp-controls">
        <button
          type="button"
          className="kp-more"
          aria-expanded={showOther}
          aria-controls="kp-other"
          onClick={() => setShowOther((v) => !v)}
        >
          {showOther ? "Hide other projects" : "Other projects"}
          <span className="tnum" style={{ color: "var(--dim)" }}>{OTHER.length}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="kp-more-icon">
            <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        {pages > 1 && (
          <div className="kp-nav">
            <div className="kp-dots">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show projects, page ${i + 1} of ${pages}`}
                  aria-current={i === page ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="kp-arrow" aria-label="Previous projects" disabled={page === 0} onClick={() => goTo(page - 1)}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <button type="button" className="kp-arrow" aria-label="Next projects" disabled={page >= pages - 1} onClick={() => goTo(page + 1)}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      <div id="kp-other" className="kp-other" hidden={!showOther}>
        {OTHER.map((p) => (
          <article key={p.name} className="kp-other-row">
            <div style={{ minWidth: 0 }}>
              <Tags tags={p.tags} />
              <h3 style={{ fontSize: 20, margin: 0, lineHeight: 1.15 }}>{p.name}</h3>
            </div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--body2)" }}>{p.desc}</p>
            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: "var(--dim)", fontFamily: "ui-monospace, Menlo, monospace" }}>
              {p.stack}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

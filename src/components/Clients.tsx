"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const QUOTES = [
  {
    quote:
      "“We do doorstep pickup five nights a week across 70-plus communities in Texas. Residents use the app on their phones, our crews run off the dispatch side, and honestly? I can’t remember the last time it gave us trouble.”",
    role: "Operations",
    company: "Hello Doorstep",
    initials: "HD",
    metric: "70+ Texas communities served",
    color: "var(--c-teal)",
    tint: "var(--t-teal)",
  },
  {
    quote:
      "“Putting EMR and hospital management in one platform was the easy part to promise. Getting it to actually talk to our other clinical systems — HL7, FHIR, DICOM — was the part I worried about. It just works.”",
    role: "Clinical operations",
    company: "Omidnetcare",
    initials: "OC",
    metric: "Live clinical deployments",
    color: "var(--c-sand)",
    tint: "var(--t-sand)",
  },
  {
    quote:
      "“Renting in Norway has its own rules, and most software treats that as an afterthought. Listings, e-signed contracts, deposits, rent billing — it’s all one system now, and it was built for how renting actually works here.”",
    role: "Product",
    company: "Unite Living",
    initials: "UL",
    metric: "Norwegian rental market",
    color: "var(--c-plum)",
    tint: "var(--t-plum)",
  },
];

const LOGOS = [
  "Hello Doorstep",
  "Iron Depot",
  "Omidnetcare",
  "AuraSolveAI",
  "ShareViral",
  "Kreators Lab",
  "Unite Living",
  "Katria",
];

const ROTATE_MS = 7000;

export default function Clients() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  // Start paused for people who asked for less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || held) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % QUOTES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, held, active]);

  return (
    <section id="clients" aria-labelledby="h-cli" style={{ paddingTop: "clamp(56px,9vw,110px)" }}>
      <div className="tm-band">
        <Image src="/photo.jpg" alt="" fill sizes="100vw" className="tm-photo" />
        <span className="tm-wash" aria-hidden="true" />

        <Reveal
          className="tm-card"
          style={{ position: "relative" }}
        >
          <div
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
            }}
          >
            <div className="kp-head" style={{ marginBottom: "clamp(28px,4vw,52px)" }}>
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
                Testimonials
              </p>
              <h2 id="h-cli" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1.04, margin: 0 }}>
                <span style={{ display: "block", color: "var(--dim)" }}>What they said,</span>
                and what it did.
              </h2>
            </div>

            <div className="tm-body">
              <div className="tm-slides" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
                {QUOTES.map((q, i) => {
                  const on = i === active;
                  return (
                    <figure
                      key={q.company}
                      className="tm-slide"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${i + 1} of ${QUOTES.length}`}
                      aria-hidden={!on}
                      inert={!on}
                      data-active={on}
                    >
                      <figcaption className="tm-person">
                        <span
                          className="tm-mono"
                          aria-hidden="true"
                          style={{ background: q.tint, color: q.color, borderTop: `2px solid ${q.color}` }}
                        >
                          {q.initials}
                        </span>
                        <span style={{ display: "block", marginTop: 14, fontSize: 14.5, fontWeight: 600, color: "var(--color-text)" }}>
                          {q.company}
                        </span>
                        <span style={{ display: "block", fontSize: 13, color: "var(--dim)" }}>{q.role}</span>
                        <span className="tnum" style={{ display: "block", marginTop: 10, fontSize: 13, color: "var(--live)" }}>
                          {q.metric}
                        </span>
                      </figcaption>
                      <blockquote className="tm-quote">{q.quote}</blockquote>
                    </figure>
                  );
                })}
              </div>

              <div className="tm-controls">
                <div className="kp-dots">
                  {QUOTES.map((q, i) => (
                    <button
                      key={q.company}
                      type="button"
                      aria-label={`Show testimonial ${i + 1} of ${QUOTES.length}: ${q.company}`}
                      aria-current={i === active ? "true" : undefined}
                      onClick={() => setActive(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="tm-pause"
                  aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
                  onClick={() => setPaused((p) => !p)}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                    {paused ? (
                      <path d="M2 1v8l7-4z" fill="currentColor" />
                    ) : (
                      <path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 clamp(14px,4vw,28px)" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 36px",
            alignItems: "center",
            padding: "22px 0",
            borderBottom: "1px solid var(--line)",
            fontFamily: "var(--font-heading)",
            fontSize: 19,
            color: "var(--dim)",
          }}
        >
          {LOGOS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

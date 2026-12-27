import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseStudyBlocks from "@/components/CaseStudyBlocks";
import { CASE_STUDIES, getCaseStudy } from "@/content/caseStudies";

const SITE_URL = "https://consoliae.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  const url = `/work/${cs.slug}`;
  return {
    title: `${cs.client} case study`,
    description: cs.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Consoliae",
      title: cs.title,
      description: cs.description,
      images: [{ url: "/photo.jpg", width: 1600, height: 1180, alt: "A hydroelectric dam and its switchyard under load" }],
    },
    twitter: {
      card: "summary_large_image",
      title: cs.title,
      description: cs.description,
      images: ["/photo.jpg"],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  const related = CASE_STUDIES.filter((c) => c.slug !== cs.slug);
  const toc = [
    ...cs.sections.map((s) => ({ id: s.id, title: s.title })),
    ...(cs.faq ? [{ id: "questions", title: "Common questions" }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: cs.title,
        description: cs.description,
        url: `${SITE_URL}/work/${cs.slug}`,
        image: `${SITE_URL}/photo.jpg`,
        author: { "@id": `${SITE_URL}/#org` },
        publisher: { "@id": `${SITE_URL}/#org` },
        about: { "@type": "SoftwareApplication", name: cs.client, url: cs.liveUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Key projects", item: `${SITE_URL}/#projects` },
          { "@type": "ListItem", position: 3, name: cs.client, item: `${SITE_URL}/work/${cs.slug}` },
        ],
      },
      ...(cs.faq
        ? [
            {
              "@type": "FAQPage",
              mainEntity: cs.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="top">
        <article
          aria-labelledby="h-cs"
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "clamp(96px,12vw,136px) clamp(14px,4vw,28px) 0",
          }}
        >
          <nav aria-label="Breadcrumb" style={{ marginBottom: 28 }}>
            <ol className="cs-crumbs">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/#projects">Key projects</Link></li>
              <li aria-current="page">{cs.client}</li>
            </ol>
          </nav>

          <p
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              margin: "0 0 16px",
              fontSize: 12,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "var(--dim)",
            }}
          >
            <span style={{ width: 7, height: 7, background: cs.color }} />
            Case study · {cs.sector}
          </p>
          <h1
            id="h-cs"
            style={{
              fontSize: "clamp(36px,5.2vw,66px)",
              lineHeight: 1.02,
              margin: "0 0 20px",
              maxWidth: 940,
              textWrap: "balance",
              animation: "cfoc .6s cubic-bezier(.2,.8,.2,1) .1s both",
            }}
          >
            {cs.title}
          </h1>
          <p
            style={{
              fontSize: "clamp(16px,1.5vw,19px)",
              lineHeight: 1.55,
              color: "var(--body)",
              maxWidth: 720,
              margin: "0 0 18px",
              textWrap: "pretty",
            }}
          >
            {cs.lede}
          </p>
          <p style={{ margin: "0 0 36px", display: "flex", flexWrap: "wrap", gap: "8px 22px", fontSize: 14 }}>
            <a href={cs.liveUrl} target="_blank" rel="noopener" style={{ textDecoration: "none" }}>
              Live at {cs.liveLabel} ↗
            </a>
            <span style={{ color: "var(--dim)", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5 }}>
              {cs.tags.join(" · ")}
            </span>
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: 1,
              marginBottom: "clamp(40px,6vw,72px)",
            }}
          >
            {cs.stats.map((s, i) => (
              <div key={s.label} style={{ background: "var(--field)", padding: "22px 24px" }}>
                <p
                  className="tnum"
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(24px,2.6vw,34px)",
                    lineHeight: 1.05,
                    color: i === 0 ? "var(--live-on)" : "var(--ink-on)",
                  }}
                >
                  {s.value}
                </p>
                <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--dim-on)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          <div className="cs-body">
            <aside className="cs-toc" aria-label="On this page">
              <p>On this page</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.title}</a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="cs-main">
              {cs.sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`}>
                  <h2 id={`h-${s.id}`}>{s.title}</h2>
                  <CaseStudyBlocks blocks={s.blocks} color={cs.color} />
                </section>
              ))}

              {cs.faq && (
                <section id="questions" aria-labelledby="h-questions">
                  <h2 id="h-questions">Common questions</h2>
                  {cs.faq.map((f) => (
                    <details key={f.q} style={{ borderBottom: "1px solid var(--line)", padding: "14px 0" }}>
                      <summary
                        style={{
                          cursor: "pointer",
                          fontFamily: "var(--font-heading)",
                          fontSize: 19,
                          listStyle: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 18,
                        }}
                      >
                        {f.q}
                        <span aria-hidden="true" style={{ flex: "none", position: "relative", width: 14, height: 14 }}>
                          <span style={{ position: "absolute", left: 0, top: 6.25, width: 14, height: 1.5, background: "var(--c-steel)" }} />
                          <span
                            className="pm-vert"
                            style={{ position: "absolute", left: 6.25, top: 0, width: 1.5, height: 14, background: "var(--c-steel)", transition: "transform .18s" }}
                          />
                        </span>
                      </summary>
                      <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.6, color: "var(--body2)" }}>{f.a}</p>
                    </details>
                  ))}
                </section>
              )}
            </div>
          </div>

          <section
            aria-labelledby="h-cta"
            style={{
              marginTop: "clamp(48px,7vw,88px)",
              background: "var(--field)",
              color: "var(--ink-on)",
              padding: "clamp(28px,4vw,52px)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 28,
            }}
          >
            <div style={{ maxWidth: 620 }}>
              <h2 id="h-cta" style={{ fontSize: "clamp(28px,3.4vw,42px)", margin: "0 0 12px", color: "var(--ink-on)" }}>
                {cs.cta.title}
              </h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "rgba(234,241,247,.84)" }}>{cs.cta.text}</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 }}>
              <Link
                href="/#contact"
                className="btn"
                style={{ background: "var(--ink-on)", color: "var(--field)", padding: "12px 22px", fontSize: 15 }}
              >
                Start a project
              </Link>
              <a href="mailto:info@consoliae.com" style={{ color: "var(--live-on)", fontSize: 15, textDecoration: "none" }}>
                info@consoliae.com
              </a>
            </div>
          </section>

          <nav aria-label="More case studies" style={{ marginTop: "clamp(40px,6vw,64px)" }}>
            <p style={{ margin: "0 0 14px", fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--dim)" }}>
              Next case study
            </p>
            {related.map((r) => (
              <Link key={r.slug} href={`/work/${r.slug}`} className="cs-next" style={{ borderTop: `3px solid ${r.color}` }}>
                <span>
                  <span style={{ display: "block", fontSize: 12.5, color: "var(--dim)", marginBottom: 6 }}>
                    {r.client} · {r.sector}
                  </span>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(22px,2.4vw,30px)", lineHeight: 1.1 }}>
                    {r.title}
                  </span>
                </span>
                <svg width="22" height="22" viewBox="0 0 14 14" aria-hidden="true" style={{ flex: "none" }}>
                  <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </Link>
            ))}
            <p style={{ margin: "18px 0 0", fontSize: 14 }}>
              <Link href="/#projects" style={{ textDecoration: "none" }}>← All key projects</Link>
            </p>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}

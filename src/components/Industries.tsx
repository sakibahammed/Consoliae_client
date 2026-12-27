import Reveal from "./Reveal";

type Industry = {
  title: string;
  items: string[];
  shipped: string;
  color: string;
  tint: string;
  icon: React.ReactNode;
};

const iconProps = (color: string) => ({
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: 1.5,
  "aria-hidden": true,
});

const INDUSTRIES: Industry[] = [
  {
    title: "SaaS & technology",
    items: [
      "AI agents and voice agents",
      "Multi-product platforms and SSO",
      "Billing, trials and subscriptions",
      "Realtime feeds",
      "Workflow automation",
    ],
    shipped: "AuraSolveAI · ShareViral",
    color: "var(--c-indigo)",
    tint: "var(--t-indigo)",
    icon: (
      <svg {...iconProps("var(--c-indigo)")}>
        <rect x="3" y="4" width="18" height="16" />
        <path d="M3 8h18M9.5 12 7 14.5 9.5 17M14.5 12 17 14.5 14.5 17" />
      </svg>
    ),
  },
  {
    title: "E-commerce",
    items: [
      "Marketplaces and listings",
      "Checkout and payments",
      "Online ordering and POS",
      "Real-time sales reporting",
    ],
    shipped: "Iron Depot · Katria",
    color: "var(--c-clay)",
    tint: "var(--t-clay)",
    icon: (
      <svg {...iconProps("var(--c-clay)")}>
        <path d="M4 8h16l-1.5 12h-13z" />
        <path d="M9 11V6a3 3 0 0 1 6 0v5" />
      </svg>
    ),
  },
  {
    title: "Healthcare",
    items: [
      "EMR and hospital management",
      "HL7, FHIR and DICOM interoperability",
      "Prior authorization (CMS-0057-F)",
      "Voice front desk agents",
    ],
    shipped: "Omidnetcare · Chordline",
    color: "var(--c-teal)",
    tint: "var(--t-teal)",
    icon: (
      <svg {...iconProps("var(--c-teal)")}>
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
      </svg>
    ),
  },
  {
    title: "Real estate",
    items: [
      "Resident and tenant apps",
      "Contracts, e-signing and deposits",
      "Rent billing",
      "Operations and dispatch",
    ],
    shipped: "Hello Doorstep · Unite Living",
    color: "var(--c-sand)",
    tint: "var(--t-sand)",
    icon: (
      <svg {...iconProps("var(--c-sand)")}>
        <path d="M3 11 12 4l9 7v9H3z" />
        <rect x="9.5" y="14" width="5" height="6" />
      </svg>
    ),
  },
  {
    title: "Finance",
    items: [
      "Financing pre-approval flows",
      "Payments and payouts",
      "Billing and deposits",
    ],
    shipped: "Iron Depot · ShareViral",
    color: "var(--c-sage)",
    tint: "var(--t-sage)",
    icon: (
      <svg {...iconProps("var(--c-sage)")}>
        <rect x="2.5" y="5" width="19" height="14" />
        <path d="M2.5 9.5h19M6 15h4" />
      </svg>
    ),
  },
  {
    title: "Education",
    items: [
      "Course catalogues and enrolment",
      "Parent and student dashboards",
      "Scheduling and admin calendars",
      "Checkout",
    ],
    shipped: "Kreators Lab",
    color: "var(--c-plum)",
    tint: "var(--t-plum)",
    icon: (
      <svg {...iconProps("var(--c-plum)")}>
        <path d="M12 7v13M12 7c-2-1.5-5-2-9-2v13c4 0 7 .5 9 2 2-1.5 5-2 9-2V5c-4 0-7 .5-9 2z" />
      </svg>
    ),
  },
  {
    title: "Startups",
    items: [
      "Prototype to production",
      "MVPs built to be handed over",
      "CI/CD and cloud from day one",
      "Code you own from the first commit",
    ],
    shipped: "AuraSolveAI · Kreators Lab",
    color: "var(--c-steel)",
    tint: "var(--t-steel)",
    icon: (
      <svg {...iconProps("var(--c-steel)")}>
        <path d="M12 2.5c3 2.2 4.5 5.5 4.5 9.5L15 16H9l-1.5-4c0-4 1.5-7.3 4.5-9.5z" />
        <path d="M7.5 12 4 15.5V19l4-2M16.5 12l3.5 3.5V19l-4-2M10.5 19.5 12 22l1.5-2.5" />
        <circle cx="12" cy="9.5" r="1.75" />
      </svg>
    ),
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="h-ind"
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: "clamp(56px,9vw,110px) clamp(14px,4vw,28px) 0",
      }}
    >
      <div className="ind-grid">
        <div className="ind-head">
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
            <span style={{ width: 7, height: 7, background: "var(--steel)" }} />
            Industries
          </p>
          <h2
            id="h-ind"
            style={{
              fontSize: "clamp(32px,4.2vw,56px)",
              lineHeight: 1.02,
              margin: 0,
              textWrap: "balance",
            }}
          >
            <span style={{ display: "block", color: "var(--dim)" }}>Different industries,</span>
            the same standard.
          </h2>
        </div>

        {INDUSTRIES.map((ind, i) => (
          <Reveal
            key={ind.title}
            as="article"
            delay={(i % 3) * 0.05}
            className="ind-card"
            style={{ "--ind-tint": ind.tint, "--ind-color": ind.color } as React.CSSProperties}
          >
            <span
              style={{
                width: 52,
                height: 52,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: ind.tint,
                borderTop: `2px solid ${ind.color}`,
              }}
            >
              {ind.icon}
            </span>
            <div style={{ marginTop: "auto" }}>
              <h3 style={{ fontSize: 22, margin: "0 0 12px" }}>{ind.title}</h3>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  fontSize: 14.5,
                  lineHeight: 1.45,
                  color: "var(--body2)",
                }}
              >
                {ind.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p
                style={{
                  margin: "16px 0 0",
                  paddingTop: 12,
                  borderTop: "1px solid var(--line)",
                  fontSize: 12,
                  color: "var(--dim)",
                  fontFamily: "ui-monospace, Menlo, monospace",
                }}
              >
                Shipped: {ind.shipped}
              </p>
            </div>
          </Reveal>
        ))}

        <div className="ind-cta">
          <p
            style={{
              margin: "0 0 20px",
              fontSize: 16,
              lineHeight: 1.6,
              color: "var(--body)",
              maxWidth: 400,
              textWrap: "pretty",
            }}
          >
            We have shipped into regulated healthcare, Norwegian rental law and Texas
            multifamily operations. The domain changes. The engineering standard does not.
          </p>
          <a
            href="#work"
            className="btn btn-secondary"
            style={{ padding: "11px 20px", fontSize: 15 }}
          >
            See the work
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

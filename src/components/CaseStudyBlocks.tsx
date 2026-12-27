import type { Block } from "@/content/caseStudies";

const MONO = "ui-monospace, Menlo, monospace";

function Lead({ lead, text }: { lead?: string; text: string }) {
  if (!lead) return <>{text}</>;
  const joiner = /[.!?]$/.test(lead) ? " " : ": ";
  return (
    <>
      <strong style={{ fontWeight: 600, color: "var(--color-text)" }}>{lead}</strong>
      {joiner}
      {text}
    </>
  );
}

export default function CaseStudyBlocks({ blocks, color }: { blocks: Block[]; color: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p":
            return (
              <p key={i} className="cs-p">
                {b.text}
              </p>
            );

          case "list":
            return (
              <ul key={i} className="cs-list">
                {b.items.map((it) => (
                  <li key={it.text}>
                    <span aria-hidden="true" style={{ background: color }} />
                    <div>
                      <Lead {...it} />
                    </div>
                  </li>
                ))}
              </ul>
            );

          case "steps":
            return (
              <ol key={i} className="cs-steps">
                {b.items.map((it, n) => (
                  <li key={it.lead}>
                    <span className="tnum" aria-hidden="true" style={{ color, borderColor: color }}>
                      {n + 1}
                    </span>
                    <div>
                      <Lead {...it} />
                    </div>
                  </li>
                ))}
              </ol>
            );

          case "cards":
            return (
              <div key={i} className="cs-cards">
                {b.items.map((it) => (
                  <div key={it.title} style={{ borderTop: `2px solid ${color}` }}>
                    <h3 style={{ fontSize: 19, margin: "0 0 8px" }}>{it.title}</h3>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "var(--body2)" }}>{it.text}</p>
                  </div>
                ))}
              </div>
            );

          case "diagram":
            return (
              <figure key={i} className="blueprint cs-diagram">
                <i className="corner tl" />
                <i className="corner tr" />
                <i className="corner bl" />
                <i className="corner br" />
                {b.tiers.map((tier, t) => (
                  <div key={t}>
                    {tier.note && (
                      <p className="cs-diagram-note">
                        <span aria-hidden="true">↓</span> {tier.note}
                      </p>
                    )}
                    <div className="cs-diagram-row">
                      {tier.nodes.map((n) => (
                        <div key={n.name} style={tier.nodes.length === 1 ? { borderColor: color } : undefined}>
                          <strong style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 16 }}>
                            {n.name}
                          </strong>
                          <span style={{ fontSize: 12.5, color: "var(--dim)" }}>{n.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <figcaption style={{ marginTop: 14, fontSize: 12, color: "var(--dim)" }}>{b.caption}</figcaption>
              </figure>
            );

          case "stack":
            return (
              <dl key={i} className="cs-stack">
                {b.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd style={{ fontFamily: MONO }}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            );
        }
      })}
    </>
  );
}

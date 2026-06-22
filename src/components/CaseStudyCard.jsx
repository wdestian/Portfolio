export default function CaseStudyCard({ study }) {
  return (
    <article
      id={study.id}
      className="py-12 md:py-16"
      style={{ borderTop: "1px solid var(--stone)", borderTopWidth: "1px", borderTopColor: "rgba(138,130,117,0.3)" }}
    >
      <div className="flex items-start gap-4 mb-6">
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--terracotta)",
          }}
        >
          {study.tag}
        </span>
        <div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              color: "var(--ink)",
              lineHeight: 1.1,
            }}
          >
            {study.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "var(--olive)",
              marginTop: "4px",
            }}
          >
            {study.subtitle}
          </p>
        </div>
      </div>

      {study.isPlaceholder && (
        <div
          className="mb-6 px-4 py-3 text-sm"
          style={{
            background: "rgba(232,99,44,0.08)",
            border: "1px dashed var(--terracotta)",
            color: "var(--terracotta)",
            fontFamily: "var(--font-mono)",
            fontSize: "12.5px",
          }}
        >
          Draft — swap [PLACEHOLDER] copy and TBD metrics with real project data.
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-8 max-w-md">
        {study.metrics.map((m, i) => (
          <div key={i}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.5rem",
                fontWeight: 500,
                color: "var(--ink)",
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "12px",
                color: "var(--stone)",
              }}
            >
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "17px",
          color: "var(--ink)",
          lineHeight: 1.7,
          maxWidth: "640px",
        }}
        className="mb-8"
      >
        {study.summary}
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--terracotta)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-3"
          >
            Problem
          </h4>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--stone)",
              lineHeight: 1.7,
            }}
          >
            {study.problem}
          </p>
        </div>

        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--terracotta)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-3"
          >
            Process
          </h4>
          <ul className="space-y-2">
            {study.process.map((p, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "var(--stone)",
                  lineHeight: 1.6,
                }}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--terracotta)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-3"
          >
            Outcome
          </h4>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--stone)",
              lineHeight: 1.7,
            }}
          >
            {study.outcome}
          </p>
        </div>

        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--terracotta)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-3"
          >
            Reflection
          </h4>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--stone)",
              lineHeight: 1.7,
            }}
          >
            {study.reflection}
          </p>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-x-6 gap-y-1 mt-8 pt-4"
        style={{ borderTop: "1px solid rgba(138,130,117,0.2)" }}
      >
        <Meta label="Company" value={study.company} />
        <Meta label="Year" value={study.year} />
        <Meta label="Role" value={study.role} />
      </div>
    </article>
  );
}

function Meta({ label, value }) {
  return (
    <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}>
      <span style={{ color: "var(--stone)" }}>{label}: </span>
      <span style={{ color: "var(--ink)" }}>{value}</span>
    </div>
  );
}

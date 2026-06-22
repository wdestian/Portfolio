import { achievements } from "../data/content";

export default function Leadership() {
  return (
    <section id="leadership" className="py-16 md:py-20">
      <SectionHeader num="02" title="Leadership" />

      <div className="grid md:grid-cols-3 gap-10 mt-10">
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              fontWeight: 600,
              color: "var(--terracotta)",
              lineHeight: 1,
            }}
          >
            4
          </div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--ink)",
              marginTop: "8px",
            }}
          >
            designers led, junior to senior — owning growth plans, design
            critique, and day-to-day mentorship.
          </p>
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              fontWeight: 600,
              color: "var(--terracotta)",
              lineHeight: 1,
            }}
          >
            1
          </div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--ink)",
              marginTop: "8px",
            }}
          >
            design system built to keep website, dashboards, CMS, and
            applications consistent and easy to update.
          </p>
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              fontWeight: 600,
              color: "var(--terracotta)",
              lineHeight: 1,
            }}
          >
            3
          </div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "var(--ink)",
              marginTop: "8px",
            }}
          >
            years progressing from Product Designer to Lead at the same
            company — through Agro App, Harvest Platform, and beyond.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <h4
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "var(--stone)",
            letterSpacing: "0.05em",
          }}
          className="uppercase mb-4"
        >
          Recognition
        </h4>
        {achievements.map((a, i) => (
          <div key={i} className="flex items-baseline gap-3">
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "1.1rem",
                color: "var(--ink)",
              }}
            >
              {a.title}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--stone)",
              }}
            >
              {a.org} · {a.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ num, title }) {
  return (
    <div className="flex items-baseline gap-4">
      <span
        style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--terracotta)" }}
      >
        {num}
      </span>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
          color: "var(--ink)",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

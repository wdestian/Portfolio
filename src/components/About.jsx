import {
  profile,
  experience,
  skills,
  tools,
  certifications,
  education,
  languages,
} from "../data/content";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="flex items-baseline gap-4 mb-10">
        <span
          style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--terracotta)" }}
        >
          03
        </span>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
            color: "var(--ink)",
          }}
        >
          About
        </h2>
      </div>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "18px",
          color: "var(--ink)",
          lineHeight: 1.75,
          maxWidth: "640px",
        }}
        className="mb-14"
      >
        For over 4 years, I've crafted user-centered solutions across startups
        and agencies like Twiscode and Maxxi Tani. I thrive on turning
        research into clarity — helping teams design products that actually
        matter to the people who use them.
      </p>

      {/* Experience timeline */}
      <div className="mb-16">
        <h4
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "var(--stone)",
            letterSpacing: "0.05em",
          }}
          className="uppercase mb-6"
        >
          Experience
        </h4>
        <div className="space-y-10">
          {experience.map((job, i) => (
            <div
              key={i}
              className="grid md:grid-cols-[180px_1fr] gap-3 md:gap-8"
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  color: "var(--stone)",
                }}
              >
                {job.period}
              </div>
              <div>
                <div className="flex items-baseline gap-2 flex-wrap mb-2">
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      fontSize: "1.15rem",
                      color: "var(--ink)",
                    }}
                  >
                    {job.role}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "var(--olive)",
                    }}
                  >
                    — {job.company}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {job.points.map((p, j) => (
                    <li
                      key={j}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14.5px",
                        color: "var(--stone)",
                        lineHeight: 1.6,
                      }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills / tools / education grid */}
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--stone)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-4"
          >
            Skills
          </h4>
          <ul className="space-y-1.5">
            {skills.map((s, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14.5px",
                  color: "var(--ink)",
                }}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--stone)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-4"
          >
            Tools
          </h4>
          <ul className="space-y-1.5 mb-8">
            {tools.map((t, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14.5px",
                  color: "var(--ink)",
                }}
              >
                {t}
              </li>
            ))}
          </ul>

          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--stone)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-4"
          >
            Languages
          </h4>
          <ul className="space-y-1.5">
            {languages.map((l, i) => (
              <li
                key={i}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14.5px",
                  color: "var(--ink)",
                }}
              >
                {l}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--stone)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-4"
          >
            Education
          </h4>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14.5px",
              color: "var(--ink)",
              lineHeight: 1.6,
            }}
            className="mb-8"
          >
            {education.degree}
            <br />
            {education.school}
            <br />
            <span style={{ color: "var(--stone)" }}>{education.period}</span>
          </p>

          <h4
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--stone)",
              letterSpacing: "0.05em",
            }}
            className="uppercase mb-4"
          >
            Certifications
          </h4>
          <ul className="space-y-3">
            {certifications.map((c, i) => (
              <li key={i}>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13.5px",
                    color: "var(--ink)",
                    lineHeight: 1.4,
                  }}
                >
                  {c.title}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    color: "var(--stone)",
                  }}
                >
                  {c.org}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { profile } from "../data/content";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ borderTop: "1px solid rgba(138,130,117,0.3)" }}
    >
      <div className="flex items-baseline gap-4 mb-8">
        <span
          style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--terracotta)" }}
        >
          04
        </span>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
            color: "var(--ink)",
          }}
        >
          Contact
        </h2>
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(2rem, 6vw, 3.5rem)",
          color: "var(--ink)",
          lineHeight: 1.05,
        }}
        className="mb-10 max-w-2xl"
      >
        Let's design something that matters.
      </h3>

      <div className="flex flex-wrap gap-x-10 gap-y-4">
        <ContactLink label="Email" value={profile.email} href={`mailto:${profile.email}`} />
        <ContactLink label="LinkedIn" value="wdestian" href={profile.linkedin} />
        <ContactLink label="Behance" value="wahyudestian" href={profile.behance} />
        <ContactLink label="Notion" value="Full portfolio" href={profile.notion} />
      </div>

      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          color: "var(--stone)",
        }}
        className="mt-20"
      >
        {profile.name} — {profile.location}
      </p>
    </section>
  );
}

function ContactLink({ label, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group"
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--stone)",
          letterSpacing: "0.05em",
        }}
        className="uppercase mb-1"
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "16px",
          fontWeight: 600,
          color: "var(--ink)",
          borderBottom: "1px solid var(--ink)",
        }}
        className="group-hover:opacity-60 transition-opacity"
      >
        {value}
      </div>
    </a>
  );
}

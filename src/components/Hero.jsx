import { profile } from "../data/content";

export default function Hero() {
  return (
    <header className="pt-16 pb-20 md:pt-24 md:pb-28">
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          color: "var(--terracotta)",
          letterSpacing: "0.08em",
        }}
        className="mb-6 uppercase"
      >
        {profile.location} — Available for new roles
      </div>

      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(2.75rem, 8vw, 6rem)",
          lineHeight: 0.98,
          letterSpacing: "-0.02em",
          color: "var(--ink)",
        }}
        className="mb-8"
      >
        {profile.name}
      </h1>

      <div className="max-w-2xl">
        <p
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
            color: "var(--olive)",
            lineHeight: 1.3,
          }}
          className="mb-6"
        >
          {profile.role} — turning research into clarity.
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            color: "var(--stone)",
            lineHeight: 1.7,
          }}
        >
          {profile.tagline}
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mt-10">
        <a
          href="#work"
          className="px-6 py-3 transition-transform hover:-translate-y-0.5"
          style={{
            background: "var(--ink)",
            color: "var(--cream)",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          See selected work
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="px-6 py-3 transition-transform hover:-translate-y-0.5"
          style={{
            border: "1px solid var(--ink)",
            color: "var(--ink)",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}

const sections = [
  { id: "work", label: "Selected Work", num: "01" },
  { id: "leadership", label: "Leadership", num: "02" },
  { id: "about", label: "About", num: "03" },
  { id: "contact", label: "Contact", num: "04" },
];

export default function SideNav({ activeSection }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="hidden lg:flex flex-col gap-1 sticky top-32 self-start shrink-0"
      style={{ width: "200px" }}
      aria-label="Section navigation"
    >
      {sections.map((s) => (
        <button
          key={s.id}
          onClick={() => scrollTo(s.id)}
          className="group flex items-baseline gap-3 text-left py-2 cursor-pointer"
          style={{
            color: activeSection === s.id ? "var(--ink)" : "var(--stone)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: activeSection === s.id ? "var(--terracotta)" : "var(--stone)",
            }}
          >
            {s.num}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: activeSection === s.id ? 600 : 500,
              borderBottom:
                activeSection === s.id
                  ? "1px solid var(--terracotta)"
                  : "1px solid transparent",
            }}
            className="group-hover:opacity-70 transition-opacity"
          >
            {s.label}
          </span>
        </button>
      ))}
    </nav>
  );
}

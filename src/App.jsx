import { useEffect, useState } from "react";
import GrowthLine from "./components/GrowthLine";
import SideNav from "./components/SideNav";
import Hero from "./components/Hero";
import CaseStudyCard from "./components/CaseStudyCard";
import Leadership from "./components/Leadership";
import About from "./components/About";
import Contact from "./components/Contact";
import { caseStudies } from "./data/content";

function App() {
  const [activeSection, setActiveSection] = useState("work");
  const sectionIds = ["work", "leadership", "about", "contact"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh" }}>
      <GrowthLine />
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Hero />
        <div className="flex gap-16">
          <SideNav activeSection={activeSection} />
          <main className="flex-1 min-w-0">
            <section id="work" className="py-4">
              <div className="flex items-baseline gap-4 mb-2">
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "13px",
                    color: "var(--terracotta)",
                  }}
                >
                  01
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
                    color: "var(--ink)",
                  }}
                >
                  Selected Work
                </h2>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "var(--stone)",
                  maxWidth: "480px",
                }}
                className="mb-2"
              >
                Three projects from leading product design at Maxxi Tani —
                from field operations to the design system that ties it all
                together.
              </p>
              {caseStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
              ))}
            </section>

            <Leadership />
            <About />
            <Contact />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";

export default function GrowthLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const pct = scrollable > 0 ? h.scrollTop / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, pct)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // thickness grows from 2px to 6px as the page progresses — a literal "growth" metaphor
  const thickness = 2 + progress * 4;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50"
      style={{ height: "6px" }}
    >
      <div
        style={{
          height: `${thickness}px`,
          width: `${progress * 100}%`,
          background: "var(--terracotta)",
          transition: "height 0.15s ease-out",
        }}
      />
    </div>
  );
}

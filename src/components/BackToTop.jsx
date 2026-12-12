import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 flex size-12 items-center justify-center rounded-full bg-ink text-white shadow-card transition-[background-color,transform] duration-200 hover:bg-black active:scale-95"
      aria-label="Scroll to top"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
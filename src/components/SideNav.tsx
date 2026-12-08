"use client";
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "home", label: "Accueil" },
  { id: "projects", label: "Projets" },
  { id: "experiences", label: "Expériences" },
  { id: "contact", label: "Contact" },
];

export default function SideNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActive(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-7">
      {SECTIONS.map((section) => {
        const isActive = active === section.id;
        return (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            data-cursor-hover
            className="group relative flex items-center justify-center py-1"
            aria-label={section.label}
          >
            <span
              className={`text-[10px] font-medium tracking-[0.25em] uppercase transition-colors duration-300 ${
                isActive
                  ? "text-white"
                  : "text-gray-600 group-hover:text-gray-300"
              }`}
              style={{ writingMode: "vertical-rl" }}
            >
              {section.label}
            </span>
            <span
              className={`absolute -left-3 top-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                isActive
                  ? "w-1.5 h-4 bg-primary"
                  : "w-1 h-1 bg-gray-700 group-hover:bg-gray-500"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}

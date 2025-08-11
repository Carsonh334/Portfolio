import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const items = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Goals", href: "#goals", id: "goals" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const initial = window.location.hash.replace("#", "") || "home";
    setActiveSection(initial);
  }, []);

  useEffect(() => {
    const sections = items
      .map((it) => document.getElementById(it.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { root: null, rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    const onScrollTop = () => {
      if (window.scrollY < 8) setActiveSection("home");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  useEffect(() => {
    const includeHomeHash = false;
    const hash =
      activeSection === "home" && !includeHomeHash ? "" : `#${activeSection}`;
    const { pathname, search } = window.location;
    const newUrl = hash
      ? `${pathname}${search}${hash}`
      : `${pathname}${search}`;
    const currentUrl = `${pathname}${search}${window.location.hash}`;
    if (newUrl !== currentUrl) window.history.replaceState(null, "", newUrl);
  }, [activeSection]);

  return (
    <nav
      className="sticky top-0 z-50 shadow
                    bg-white/80 dark:bg-slate-900/80 backdrop-blur
                    supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-slate-900/60"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          onClick={(e) => {
            if (window.location.pathname === "/") {
              e.preventDefault();
              document
                .getElementById("home")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
              setActiveSection("home");
            }
          }}
          className="text-xl font-bold text-blue-700 dark:text-blue-400"
        >
          Carson Hom
        </Link>

        <div className="flex items-center gap-4">
          <ul className="flex gap-6 text-sm md:text-base font-medium">
            {items.map(({ label, href, id }) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={href}
                    onClick={() => setActiveSection(id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition ${
                      isActive
                        ? "text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
          {/* <ThemeToggle /> */}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

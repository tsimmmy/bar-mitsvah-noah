import { useEffect, useState, type ReactNode } from "react";
import { Home, Phone } from "lucide-react";

const MagenDavid = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="12,2 22,19 2,19" />
    <polygon points="12,22 22,5 2,5" />
  </svg>
);

const links: { name: string; target: string; icon: ReactNode }[] = [
  { name: "Accueil", target: "hero", icon: <Home size={18} /> },
  { name: "Synagogue", target: "synagogue", icon: <MagenDavid /> },
  { name: "Contact", target: "contact", icon: <Phone size={18} /> },
];

const Navbar = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    for (const link of links) {
      const el = document.getElementById(link.target);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border">
      {/* Desktop */}
      <div className="hidden md:flex items-center justify-center h-16">
        <div className="flex gap-8">
          {links.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className={`relative font-sans text-sm uppercase tracking-widest transition-colors ${
                active === link.target
                  ? "text-red-500 font-bold"
                  : "text-[hsl(220,60%,20%)]/70 hover:text-red-500"
              }`}
            >
              <span className="inline-flex items-center gap-2">{link.icon} {link.name}</span>
              {active === link.target && (
                <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-red-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile with icons */}
      <div className="md:hidden flex items-center justify-around h-14 px-1">
        {links.map((link) => {
          const isActive = active === link.target;
          return (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="group flex flex-col items-center gap-0.5 flex-1 py-1"
            >
              <span className={`transition-colors duration-300 ${isActive ? "text-red-500" : "text-[hsl(220,60%,20%)]/40 group-hover:text-red-500"}`}>
                {link.icon}
              </span>
              <span className={`font-sans text-[9px] tracking-wider uppercase transition-colors duration-300 ${isActive ? "text-red-500" : "text-[hsl(220,60%,20%)]/40 group-hover:text-red-500"}`}>
                {link.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;

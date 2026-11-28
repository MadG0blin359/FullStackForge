import { cn } from "@/lib/utils";
import { Link } from "react-scroll";
import { useState, useEffect } from "react";
import { MenuIcon, XIcon } from "lucide-react";

const navLinks = [
  { name: "Intro", href: "home" },
  { name: "Projects", href: "projects" },
  { name: "Experience", href: "about" },
  { name: "Stack", href: "skills" },
  { name: "Contact", href: "contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      if (scrollY < 100) {
        setActiveSection("home");
        return;
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
        return;
      }

      const triggerLine = window.innerHeight * 0.4;
      let current = "home";
      for (const link of navLinks) {
        const element = document.getElementById(link.href);
        if (element && element.getBoundingClientRect().top <= triggerLine) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Wrapper for floating effect */}
      <div
        className={cn(
          "fixed z-50 left-0 right-0 mx-auto",
          "transition-all duration-500 ease-in-out",
          isScrolled ? "top-4 max-w-5xl px-4" : "top-0 max-w-none px-0",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between",
            "transition-all duration-500 ease-in-out",
            isScrolled
              ? "px-8 py-3 rounded-full backdrop-blur-xl bg-gray-900/90 border border-white/10 shadow-lg"
              : "px-5 py-2 sm:py-5 md:px-10 xl:px-20 max-sm:backdrop-blur-md",
          )}
        >
          {/* Logo or Portfolio Name */}
          <div>
            <span className="text-xl font-bold cursor-pointer">
              <Link
                to="home"
                href="#home"
                smooth={true}
                duration={500}
                onClick={() => setActiveSection("home")}
              >
                <span className="text-glow">Shawaiz</span>{" "}
                <span className="text-primary">Shahid</span>
              </Link>
            </span>
          </div>

          {/* Desktop Navigation */}
          <ul
            className={cn(
              "flex items-center gap-3 max-sm:hidden",
              isScrolled && "ml-8",
            )}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    href={`#${link.href}`}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveSection(link.href)}
                    className={cn(
                      "active:scale-95 cursor-pointer transition-all duration-300",
                      isScrolled
                        ? cn(
                            "inline-flex items-center px-4 py-1.5 text-sm rounded-full border",
                            isActive
                              ? "text-primary bg-primary/15 border-primary/40 font-semibold shadow-[0_0_12px_rgba(139,92,246,0.35)]"
                              : "border-transparent text-white/80 hover:text-primary hover:bg-primary/10",
                          )
                        : cn(
                            "nav-desktop-li-items",
                            isActive &&
                              "text-primary bg-gray-800 ring-1 ring-primary/60 shadow-[0_0_14px_rgba(139,92,246,0.45)]",
                          ),
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={handleMobileMenu}
            className="sm:hidden rounded-full z-20 p-2 drop-shadow-[0_0_8px_#ffffff] text-white transition-all duration-300"
            aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={cn(
          "fixed sm:hidden z-40 left-4 right-4 top-24",
          "rounded-2xl",
          "backdrop-blur-xl bg-gray-900/80 border border-white/10",
          "shadow-lg",
          "transition-all duration-300 ease-out",
          "overflow-hidden",
          isMobileMenuOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-4 pointer-events-none",
        )}
      >
        <ul className="flex flex-col py-4">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.name}>
                <Link
                  to={link.href}
                  href={`#${link.href}`}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(link.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between px-6 py-3 cursor-pointer transition-all duration-200 border-l-2",
                    isActive
                      ? "text-primary bg-primary/15 font-medium border-primary"
                      : "border-transparent text-white/80 hover:text-primary hover:bg-white/5",
                  )}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(139,92,246,0.8)]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Navbar;

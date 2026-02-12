import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Service", href: "#service" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lockActiveRef = useRef(false);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActive(`#${section.id}`);
        }
      });

      if (!lockActiveRef.current) {
       const sections = document.querySelectorAll("section");
       sections.forEach((section) => {
         const rect = section.getBoundingClientRect();
         if (rect.top <= 100 && rect.bottom >= 100) {
           setActive(`#${section.id}`);
         }
       });
    }

      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll handler
  const handleNavClick = (href) => (e) => {
    e.preventDefault();
    lockActiveRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);

    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(href);
    setIsOpen(false);

    lockTimerRef.current = setTimeout(() => {
      lockActiveRef.current = false;
    }, 700);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-black/5 transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-24 items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={handleNavClick("#home")}
            className="flex items-center gap-3"
          >
            <div className="h-12 w-12 rounded-full bg-black/10" />
            <div>
              <div className="text-xl font-extrabold">BACUS</div>
              <div className="text-sm text-black/60 -mt-1">Call Centers LLC</div>
            </div>
          </a>

          {/* Hamburger (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden ml-auto inline-flex h-12 w-12 items-center justify-center rounded-lg border border-black/10 hover:bg-black/5 transition"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <div className="relative h-5 w-6">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full bg-black transition duration-300 ${
                  isOpen ? "translate-y-[9px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2px] w-full bg-black transition duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-full bg-black transition duration-300 ${
                  isOpen ? "-translate-y-[9px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>

          {/* Menu (Desktop) */}
          <nav className="hidden md:flex items-center gap-10 ml-auto">
            {navItems
              .filter((item) => item.href !== "#contact")
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick(item.href)}
                  className={`relative pb-2 transition ${
                    active === item.href
                      ? "text-black font-semibold"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {item.label}

                  {/* underline */}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-1 h-[3px] w-12 bg-orange-500 rounded-full
                    origin-center scale-x-0 opacity-0
                    transition-[transform,opacity] duration-300 ease-out
                    ${active === item.href ? "scale-x-100 opacity-100" : ""}`}
                    
                  />
                </a>
              ))}

            {/* Contact button */}
            <a
              href="#connect"
              onClick={(e) => {
                handleNavClick("#connect")(e);
                setActive("#connect");
              }}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                active === "#connect"
                  ? "bg-orange-500 text-black"
                  : "bg-black text-orange-500"
              }`}
            >
              Contact Us
            </a>
          </nav>
        </div>

        {/* Menu (Mobile Dropdown) */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen
              ? "max-h-96 opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-2"
          }`}
        >
          <nav className="mt-3 flex flex-col gap-4 px-6 pb-6">
            {navItems
              .filter((item) => item.href !== "#contact")
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    handleNavClick(item.href)(e);
                    setActive(item.href);
                    setIsOpen(false);
                  }}
                  className={`transition ${
                    active === item.href
                      ? "text-black font-semibold"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {item.label}
                </a>
              ))}

            <a
              href="#connect"
              onClick={(e) => {
                handleNavClick("#connect")(e);
                setActive("#connect");
                setIsOpen(false);
              }}
              className={`mt-2 rounded-full px-6 py-3 text-center text-sm font-semibold transition ${
                active === "#connect"
                  ? "bg-orange-500 text-black"
                  : "bg-black text-orange-500"
              }`}
            >
              Contact Us
            </a>
          </nav>
        </div>

      </div>
    </header>
  );
}

import { Flame, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-steel-deep/95 backdrop-blur-md border-b border-yellow/20 shadow-industrial"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 bg-yellow rounded-sm flex items-center justify-center yellow-glow-sm group-hover:yellow-glow transition-all duration-300">
                <Flame className="w-5 h-5 text-steel-deep" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-900 text-sm uppercase tracking-widest text-yellow">
                  PANDA
                </span>
                <span className="font-display font-600 text-[10px] uppercase tracking-widest text-white/70">
                  WELDING & CUTTING
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="px-4 py-2 text-sm font-display font-600 uppercase tracking-wider text-white/70 hover:text-yellow transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-yellow group-hover:w-full transition-all duration-300" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick("#contact")}
                className="ml-4 px-5 py-2 bg-yellow text-steel-deep font-display font-700 text-sm uppercase tracking-wider rounded-sm hover:shadow-yellow transition-all duration-300"
              >
                Get a Quote
              </button>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 pt-16 bg-steel-deep/98 backdrop-blur-lg"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-display font-700 uppercase tracking-widest text-white hover:text-yellow transition-colors py-3"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => handleNavClick("#contact")}
                className="mt-6 px-8 py-3 bg-yellow text-steel-deep font-display font-700 text-lg uppercase tracking-wider rounded-sm yellow-glow"
              >
                Get a Quote
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, BookOpen, Target, Trophy } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/profs", label: "Vos Profs" },
  {
    label: "Niveaux",
    children: [
      { href: "/college-lycee", label: "Collège", sub: "6ème à 3ème", icon: BookOpen },
      { href: "/college-lycee", label: "Lycée", sub: "2nde à Terminale", icon: Target },
      { href: "/cpge-postbac", label: "CPGE & Post-Bac", sub: "Grandes Écoles", icon: Trophy },
    ],
  },
  { href: "/tarifs", label: "Nos Tarifs" },
  { href: "/actualites", label: "Actualités" },
  { href: "/devenir-prof", label: "Devenir Prof" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ferme les menus au changement de page, pendant le rendu plutôt que dans
  // un effet (règle react-hooks/set-state-in-effect de React 19).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream/90 backdrop-blur-md shadow-soft border-b border-ink/6" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-coral flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">M²</span>
              </div>
              <span className="font-display font-bold text-xl text-ink">
                MathSquads
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      aria-expanded={dropdownOpen}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        link.children.some((c) => c.href === pathname)
                          ? "text-coral-deep bg-coral/8"
                          : "text-ink/70 hover:text-ink hover:bg-ink/5"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-full left-0 mt-2 w-60 rounded-xl overflow-hidden bg-white border border-ink/8 shadow-card"
                        >
                          {link.children.map((child) => {
                            const Icon = child.icon;
                            return (
                              <Link
                                key={child.href + child.label}
                                href={child.href}
                                className={`flex items-center gap-3 px-4 py-3 transition-colors duration-150 ${
                                  pathname === child.href
                                    ? "text-coral-deep bg-coral/8"
                                    : "text-ink/70 hover:text-ink hover:bg-ink/5"
                                }`}
                              >
                                <div className="w-7 h-7 rounded-lg bg-coral/10 flex items-center justify-center flex-shrink-0">
                                  <Icon size={14} className="text-coral" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold">{child.label}</div>
                                  <div className="text-xs text-ink/70">{child.sub}</div>
                                </div>
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href!}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "text-coral-deep bg-coral/8"
                        : "text-ink/70 hover:text-ink hover:bg-ink/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/tarifs#booking" className="btn-primary text-sm">
                1ère heure offerte
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-ink/70 hover:text-ink hover:bg-ink/5 transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-cream flex flex-col pt-20 px-6"
            >
              <nav className="flex flex-col gap-2">
                {links.map((link) =>
                  link.children ? (
                    <div key={link.label}>
                      <div className="px-4 py-2 text-xs font-medium text-ink/70">
                        {link.label}
                      </div>
                      {link.children.map((child) => (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                            pathname === child.href
                              ? "text-coral-deep bg-coral/8"
                              : "text-ink/70 hover:text-ink hover:bg-ink/5"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href!}
                      className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        pathname === link.href
                          ? "text-coral-deep bg-coral/8"
                          : "text-ink/70 hover:text-ink hover:bg-ink/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </nav>
              <div className="mt-6">
                <Link href="/tarifs#booking" className="btn-primary w-full text-center">
                  1ère heure offerte
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

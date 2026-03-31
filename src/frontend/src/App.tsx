import { Toaster } from "@/components/ui/sonner";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import AboutSection from "./sections/AboutSection";
import AchievementsSection from "./sections/AchievementsSection";
import ContactSection from "./sections/ContactSection";
import HeroSection from "./sections/HeroSection";
import JoinSection from "./sections/JoinSection";
import MCQSection from "./sections/MCQSection";
import ProblemBankSection from "./sections/ProblemBankSection";
import ProgramsSection from "./sections/ProgramsSection";
import PublicationsSection from "./sections/PublicationsSection";
import TestimonialsSection from "./sections/TestimonialsSection";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Problem Bank", href: "#problems" },
  { label: "Publications", href: "#publications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Join Us", href: "#join" },
];

function ApexLogo({ size = 44 }: { size?: number }) {
  return (
    <img
      src="/assets/generated/apex-logo-transparent.dim_400x400.png"
      alt="Apex Mathematics Circle Logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster position="top-right" theme="dark" />

      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ApexLogo size={44} />
            <div className="hidden sm:block">
              <div className="font-serif text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                Apex Mathematics Circle
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="btn-gold hidden sm:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold"
              data-ocid="nav.primary_button"
              onClick={() => handleNav("#join")}
            >
              Apply Now
            </button>
            <button
              type="button"
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 left-0 right-0 z-40 bg-card border-b border-border px-6 py-5 lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                data-ocid="nav.primary_button"
                className="btn-gold inline-flex justify-center items-center px-5 py-2.5 rounded-full text-sm font-semibold mt-2"
                onClick={() => handleNav("#join")}
              >
                Apply Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sections */}
      <main>
        <HeroSection onCTAClick={handleNav} />
        <AboutSection />
        <ProgramsSection />
        <ProblemBankSection />
        <MCQSection />
        <PublicationsSection />
        <AchievementsSection />
        <TestimonialsSection />
        <JoinSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="section-divider py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <button
              type="button"
              className="flex items-center gap-3"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ApexLogo size={36} />
              <span className="font-serif text-sm font-medium text-foreground">
                Apex Mathematics Circle
              </span>
            </button>
            <nav className="flex flex-wrap justify-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="text-xs text-muted-foreground">
              Made with passion for mathematics
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>© {year} Apex Mathematics Circle. All rights reserved.</span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

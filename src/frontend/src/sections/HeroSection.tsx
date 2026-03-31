import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

const MATH_SYMBOLS = [
  {
    sym: "π",
    left: "8%",
    delay: "0s",
    dur: "18s",
    size: "1.4rem",
    opacity: "0.12",
  },
  {
    sym: "Σ",
    left: "15%",
    delay: "3s",
    dur: "22s",
    size: "1.1rem",
    opacity: "0.10",
  },
  {
    sym: "∫",
    left: "22%",
    delay: "7s",
    dur: "25s",
    size: "1.8rem",
    opacity: "0.09",
  },
  {
    sym: "√",
    left: "30%",
    delay: "1s",
    dur: "20s",
    size: "1.2rem",
    opacity: "0.11",
  },
  {
    sym: "∞",
    left: "38%",
    delay: "5s",
    dur: "24s",
    size: "1.3rem",
    opacity: "0.13",
  },
  {
    sym: "Δ",
    left: "45%",
    delay: "9s",
    dur: "19s",
    size: "1.0rem",
    opacity: "0.10",
  },
  {
    sym: "θ",
    left: "52%",
    delay: "2s",
    dur: "26s",
    size: "1.2rem",
    opacity: "0.09",
  },
  {
    sym: "∂",
    left: "60%",
    delay: "6s",
    dur: "21s",
    size: "1.4rem",
    opacity: "0.12",
  },
  {
    sym: "∇",
    left: "68%",
    delay: "4s",
    dur: "23s",
    size: "1.1rem",
    opacity: "0.10",
  },
  {
    sym: "λ",
    left: "75%",
    delay: "8s",
    dur: "20s",
    size: "1.3rem",
    opacity: "0.11",
  },
  {
    sym: "φ",
    left: "82%",
    delay: "0.5s",
    dur: "27s",
    size: "1.2rem",
    opacity: "0.09",
  },
  {
    sym: "ε",
    left: "90%",
    delay: "3.5s",
    dur: "22s",
    size: "1.0rem",
    opacity: "0.12",
  },
  {
    sym: "≡",
    left: "12%",
    delay: "10s",
    dur: "24s",
    size: "1.1rem",
    opacity: "0.08",
  },
  {
    sym: "⊕",
    left: "55%",
    delay: "12s",
    dur: "18s",
    size: "1.0rem",
    opacity: "0.09",
  },
  {
    sym: "∀",
    left: "35%",
    delay: "14s",
    dur: "21s",
    size: "1.1rem",
    opacity: "0.10",
  },
  {
    sym: "∃",
    left: "72%",
    delay: "11s",
    dur: "23s",
    size: "0.95rem",
    opacity: "0.09",
  },
  {
    sym: "ℕ",
    left: "25%",
    delay: "16s",
    dur: "26s",
    size: "1.2rem",
    opacity: "0.08",
  },
  {
    sym: "ℝ",
    left: "85%",
    delay: "13s",
    dur: "19s",
    size: "1.1rem",
    opacity: "0.10",
  },
];

interface Props {
  onCTAClick: (href: string) => void;
}

export default function HeroSection({ onCTAClick }: Props) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden corner-tl corner-br"
      style={{
        background:
          "linear-gradient(175deg, oklch(0.075 0.024 245) 0%, oklch(0.095 0.028 248) 50%, oklch(0.082 0.026 242) 100%)",
      }}
    >
      {/* Hero background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('/assets/generated/apex-hero-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, oklch(0.06 0.02 245) 100%)",
        }}
      />

      {/* Floating math symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {MATH_SYMBOLS.map((s) => (
          <span
            key={s.sym + s.left}
            className="math-float"
            style={{
              left: s.left,
              bottom: "-5%",
              fontSize: s.size,
              animationDuration: s.dur,
              animationDelay: s.delay,
              ["--symbol-opacity" as string]: s.opacity,
            }}
          >
            {s.sym}
          </span>
        ))}
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-label mb-6"
        >
          Think Deeper. Solve Harder. Rise Higher.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.0] tracking-tight mb-6"
        >
          Where Future
          <br />
          <span className="text-gradient-gold">Mathematicians</span>
          <br />
          Are Built
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-muted-foreground text-lg sm:text-xl font-light tracking-wide mb-10 max-w-xl mx-auto"
        >
          Apex Mathematics Circle – Elite Problem Solvers Community
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            className="btn-gold px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide"
            data-ocid="hero.primary_button"
            onClick={() => onCTAClick("#join")}
          >
            Join the Circle
          </button>
          <button
            type="button"
            className="btn-outline-gold px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide"
            data-ocid="hero.secondary_button"
            onClick={() => onCTAClick("#problems")}
          >
            Explore Problems
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { value: "50+", label: "Active Members" },
            { value: "8+", label: "Olympiad Qualifiers" },
            { value: "IMO", label: "Level Problems" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-2xl font-bold text-gradient-gold">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
      >
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}

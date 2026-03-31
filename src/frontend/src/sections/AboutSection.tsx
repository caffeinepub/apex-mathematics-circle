import { BookOpen, BrainCircuit, Trophy } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: BrainCircuit,
    title: "Deep Problem Solving",
    desc: "Tackle competition-level problems that build genuine mathematical intuition, not rote technique.",
  },
  {
    icon: BookOpen,
    title: "Research & Publication",
    desc: "Develop original proofs, write papers, and publish in our student-run mathematical journal.",
  },
  {
    icon: Trophy,
    title: "Olympiad Excellence",
    desc: "Structured preparation for IOQM, AMC, and international olympiads with curated problem sets.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">About Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Building the Next Generation of
              <span className="text-gradient-gold"> Mathematicians</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Apex Mathematics Circle is a student-led initiative dedicated to
              cultivating deep mathematical thinking, problem-solving
              excellence, and intellectual curiosity among high school students.
              Our community includes multiple national and international level
              problem solvers, creating an environment of high standards,
              collaboration, and competitive excellence.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Through rigorous problems, structured sessions, and a shared
              passion for mathematics, we aim to push students toward
              Olympiad-level mastery and beyond. We empower students to think
              independently, solve creatively, and strive for academic
              excellence at the highest level.
            </p>

            {/* President quote */}
            <div
              className="p-6 rounded-lg border border-border"
              style={{ background: "oklch(var(--card))" }}
            >
              <blockquote className="text-muted-foreground text-sm leading-relaxed italic mb-4">
                &ldquo;Mathematics is not about numbers, equations, or
                algorithms: it is about understanding. At Apex, we don&apos;t
                just solve problems — we build the minds that solve them.&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(var(--gold-light)), oklch(var(--gold-deep)))",
                  }}
                >
                  AS
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    Aliasgar Sapatwala
                  </div>
                  <div className="text-xs text-primary">
                    President, Apex Mathematics Circle
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                className="card-hover p-6 rounded-lg border border-border"
                style={{ background: "oklch(var(--card))" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(var(--gold) / 0.12)" }}
                  >
                    <f.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1.5">
                      {f.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Decorative math element */}
            <div
              className="p-6 rounded-lg border border-border text-center"
              style={{ background: "oklch(var(--card))" }}
            >
              <div className="font-mono text-primary text-sm mb-2 opacity-70">
                ∀ ε &gt; 0, ∃ δ &gt; 0 : |x - a| &lt; δ ⟹ |f(x) - L| &lt; ε
              </div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase">
                The Language of Precision
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

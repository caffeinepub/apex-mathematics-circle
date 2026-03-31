import { ClipboardCheck, FileText, Target, Users } from "lucide-react";
import { motion } from "motion/react";

const PROGRAMS = [
  {
    icon: Users,
    title: "Weekly Problem Solving Sessions",
    desc: "Collaborative weekly sessions tackling competition-level problems across all topics. Peer learning, guided discussion, and expert commentary.",
  },
  {
    icon: Target,
    title: "Olympiad Training (IOQM, AMC)",
    desc: "Structured preparation for national and international olympiads with curated problem sets, past papers, and topic-wise mastery roadmaps.",
  },
  {
    icon: FileText,
    title: "Research & Paper Writing",
    desc: "Guidance on mathematical research, proof writing, and publishing original work. Develop the skills to contribute to mathematical knowledge.",
  },
  {
    icon: ClipboardCheck,
    title: "Mock Tests & Challenges",
    desc: "Regular timed assessments simulating real competition conditions. Track progress, identify gaps, and build examination resilience.",
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Programs</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            What We Offer
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Every program is designed to stretch mathematical thinking beyond
            the classroom and toward genuine intellectual achievement.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover p-6 rounded-lg border border-border flex flex-col"
              style={{ background: "oklch(var(--card))" }}
              data-ocid={`programs.item.${i + 1}`}
            >
              <div
                className="w-11 h-11 rounded-sm flex items-center justify-center mb-5"
                style={{ background: "oklch(var(--gold) / 0.10)" }}
              >
                <prog.icon size={20} className="text-primary" />
              </div>
              <div
                className="h-0.5 w-8 mb-5 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(var(--gold-light)), oklch(var(--gold-deep)))",
                }}
              />
              <h3 className="font-serif font-semibold text-foreground text-lg leading-snug mb-3">
                {prog.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {prog.desc}
              </p>
              <button
                type="button"
                className="mt-5 text-xs text-primary hover:opacity-80 transition-opacity self-start font-medium tracking-wide"
                data-ocid={`programs.secondary_button.${i + 1}`}
              >
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

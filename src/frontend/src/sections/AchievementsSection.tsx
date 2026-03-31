import { Award, Medal, Star, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const ACHIEVEMENTS = [
  {
    icon: Medal,
    title: "IOQM Qualifiers",
    detail: "5 Members",
    desc: "Indian Olympiad Qualifier in Mathematics — national level selection.",
  },
  {
    icon: Award,
    title: "AMC Top Scorers",
    detail: "3 Members",
    desc: "AMC 10/12 scores in the top 5% globally across all divisions.",
  },
  {
    icon: Star,
    title: "State Math Olympiad",
    detail: "Gold Medal",
    desc: "First-place finish at the state-level mathematics olympiad competition.",
  },
  {
    icon: TrendingUp,
    title: "JEE Advanced",
    detail: "Top 500 Rank",
    desc: "Multiple members achieved top-500 ranks in JEE Advanced — India's toughest engineering entrance.",
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">Achievements</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Excellence
              <span className="text-gradient-gold"> Recognized</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our community includes multiple national and international level
              problem solvers. Members of Apex Mathematics Circle have
              distinguished themselves in the most prestigious competitions
              across India and internationally.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              These achievements are not just personal milestones — they are
              proof that deep, collaborative mathematical training produces
              extraordinary results. Every qualifier, every gold medal, every
              top rank is a collective victory.
            </p>

            <div
              className="mt-8 p-5 rounded-lg border border-border"
              style={{ background: "oklch(var(--card))" }}
            >
              <div className="font-serif text-3xl font-bold text-gradient-gold mb-1">
                8+
              </div>
              <div className="text-sm text-muted-foreground">
                National & International Qualifiers from our community
              </div>
            </div>
          </motion.div>

          {/* Right achievement tiles */}
          <div className="grid sm:grid-cols-2 gap-5">
            {ACHIEVEMENTS.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-hover p-6 rounded-xl border border-border"
                style={{ background: "oklch(var(--card))" }}
                data-ocid={`achievements.item.${i + 1}`}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(var(--gold) / 0.15), oklch(var(--gold) / 0.05))",
                  }}
                >
                  <a.icon size={20} className="text-primary" />
                </div>
                <div className="font-serif text-2xl font-bold text-gradient-gold mb-0.5">
                  {a.detail}
                </div>
                <div className="font-semibold text-foreground text-sm mb-2">
                  {a.title}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {a.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

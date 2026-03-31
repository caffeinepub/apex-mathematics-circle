import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";

const RESEARCH_PAPERS = [
  {
    title: "On the Distribution of Prime Gaps",
    author: "Rohan M. & Priya S.",
    date: "March 2026",
    abstract:
      "An elementary approach to understanding prime gap distribution using sieve methods and combinatorial arguments.",
  },
  {
    title: "A Geometric Approach to Polynomial Roots",
    author: "Arjun K.",
    date: "February 2026",
    abstract:
      "Visualizing complex roots through Möbius transformations and circular inversion in the complex plane.",
  },
  {
    title: "Invariants in Combinatorial Games",
    author: "Fatima Z. & Dev P.",
    date: "January 2026",
    abstract:
      "Classification of monovariant techniques in two-player combinatorial games with application to Nim variants.",
  },
];

const JOURNAL_ENTRIES = [
  {
    title: "Monthly Problem Digest Vol. 3",
    author: "Editorial Board",
    date: "March 2026",
    abstract:
      "Twelve carefully selected problems spanning number theory, algebra, geometry, and combinatorics with full solutions.",
  },
  {
    title: "Olympiad Technique Spotlight: Vieta Jumping",
    author: "Aliasgar S.",
    date: "February 2026",
    abstract:
      "A deep dive into Vieta jumping with worked examples from ISL 2006 and original problems.",
  },
  {
    title: "Student Proof Competition — Best Submissions",
    author: "Circle Members",
    date: "January 2026",
    abstract:
      "Curated best proofs from our winter proof-writing competition, with commentary from judges.",
  },
];

interface PubCardProps {
  title: string;
  author: string;
  date: string;
  abstract: string;
}

function PublicationCard({ title, author, date, abstract }: PubCardProps) {
  return (
    <div
      className="card-hover p-5 rounded-lg border border-border"
      style={{ background: "oklch(var(--card))" }}
    >
      <h4 className="font-serif font-semibold text-foreground leading-snug mb-1.5">
        {title}
      </h4>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-primary">{author}</span>
        <span className="text-muted-foreground text-xs opacity-40">·</span>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
        {abstract}
      </p>
      <button
        type="button"
        className="text-xs text-primary hover:opacity-80 transition-opacity flex items-center gap-1.5 font-medium"
      >
        Read More <ExternalLink size={11} />
      </button>
    </div>
  );
}

export default function PublicationsSection() {
  return (
    <section id="publications" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Publications</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Mathematical Discourse
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Original research, expository articles, and curated problem digests
            authored by our members.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <span
                className="w-1 h-5 rounded-full"
                style={{
                  background:
                    "linear-gradient(oklch(var(--gold-light)), oklch(var(--gold-deep)))",
                }}
              />
              Student Research Papers
            </h3>
            <div className="flex flex-col gap-4">
              {RESEARCH_PAPERS.map((p) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  data-ocid="publications.item.1"
                >
                  <PublicationCard {...p} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="font-serif text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <span
                className="w-1 h-5 rounded-full"
                style={{
                  background:
                    "linear-gradient(oklch(var(--gold-light)), oklch(var(--gold-deep)))",
                }}
              />
              Apex Circle Journal
            </h3>
            <div className="flex flex-col gap-4">
              {JOURNAL_ENTRIES.map((p) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  data-ocid="publications.item.2"
                >
                  <PublicationCard {...p} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

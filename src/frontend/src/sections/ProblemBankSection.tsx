import { Badge } from "@/components/ui/badge";
import { ChevronDown, Eye, Lightbulb } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const ARCHIVE_PROBLEMS = [
  {
    id: 1,
    category: "Number Theory",
    statement:
      "Let a,b ∈ ℤ⁺ with gcd(a,b)=1 and a+b | a²+b². Prove that a+b | a²−ab+b².",
    difficulty: "Olympiad",
    hint: "Note that a²−ab+b² = (a²+b²) − ab. Use that a+b | 2ab since a+b | 2(a²+b²) and gcd(a+b, a) = gcd(b, a) = 1.",
    solution:
      "Since a+b | a²+b² and a²+b² = (a+b)(a+b) − 2ab + ..., use divisibility algebra to conclude a+b | ab, then a+b | a²−ab+b².",
  },
  {
    id: 2,
    category: "Algebra",
    statement: "Find all f:ℝ→ℝ with f(x+y)+f(x−y)=2f(x)f(y) and f(0)=1.",
    difficulty: "Olympiad",
    hint: "Substitute x=y=0 first. Then try x=0. The functional equation is related to trigonometric identities.",
    solution:
      "f(x) = cos(αx) for some constant α ∈ ℝ, or the constant function f ≡ 0.",
  },
  {
    id: 3,
    category: "Combinatorics",
    statement:
      "100 coins all heads. Each move flips exactly 7 coins. Can you reach exactly 1 tail?",
    difficulty: "Advanced",
    hint: "Consider the parity invariant. After each move the number of tails changes by an odd amount.",
    solution:
      "No. The number of tails always has the same parity as (number of moves) × 7 mod 2. Starting from 0 tails (even), we can only reach even numbers of tails.",
  },
  {
    id: 4,
    category: "Geometry",
    statement:
      "In △ABC with AB=5, AC=7, BC=8, find the length of angle bisector AD from A to BC.",
    difficulty: "Advanced",
    hint: "Use the angle bisector length formula: AD² = AB·AC − BD·DC, where BD/DC = AB/AC.",
    solution:
      "BD = 10/3, DC = 14/3. Then AD² = 35 − 140/9 = 175/9. So AD = 5√7/3.",
  },
  {
    id: 5,
    category: "Algebra",
    statement: "For a,b,c > 0, prove: a/(b+c) + b/(c+a) + c/(a+b) ≥ 3/2",
    difficulty: "Advanced",
    hint: "Apply Nesbitt's inequality. Alternatively use the Cauchy-Schwarz inequality.",
    solution:
      "By Nesbitt's inequality this is a classical result. Add 1 to each fraction, get (a+b+c)/(b+c) + ... ≥ 3, then subtract 3.",
  },
  {
    id: 6,
    category: "Combinatorics",
    statement:
      "In any 51 integers from {1,...,100}, show two exist where one divides the other.",
    difficulty: "Olympiad",
    hint: "Partition {1,...,100} into chains by odd part: {n, 2n, 4n, ...} for each odd n ≤ 100.",
    solution:
      "There are exactly 50 such chains. Choosing 51 integers, by pigeonhole two lie in the same chain, hence one divides the other.",
  },
];

const DIFFICULTY_STYLES: Record<string, string> = {
  Olympiad: "text-primary border-primary/30 bg-primary/5",
  Advanced: "text-blue-400 border-blue-400/30 bg-blue-400/5",
  Beginner: "text-green-400 border-green-400/30 bg-green-400/5",
};

export default function ProblemBankSection() {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [archiveHints, setArchiveHints] = useState<Record<number, boolean>>({});
  const [archiveSolutions, setArchiveSolutions] = useState<
    Record<number, boolean>
  >({});

  const toggleArchiveHint = (id: number) =>
    setArchiveHints((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleArchiveSolution = (id: number) =>
    setArchiveSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="problems" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Problem Bank</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Sharpen Your Mind
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Problem of the Week */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div
              className="p-7 rounded-xl border h-full"
              style={{
                background: "oklch(var(--card))",
                borderColor: "oklch(var(--gold) / 0.25)",
                boxShadow: "0 0 40px oklch(var(--gold) / 0.05)",
              }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="section-label">Problem of the Week</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                Number Theory – Construction Insight
              </h3>
              <Badge
                className={`mb-4 text-[10px] font-medium ${DIFFICULTY_STYLES.Olympiad}`}
                variant="outline"
              >
                IMO Level ⭐⭐⭐⭐
              </Badge>

              <div
                className="p-4 rounded-lg mb-5 font-mono text-sm text-foreground leading-relaxed"
                style={{ background: "oklch(var(--navy-form))" }}
              >
                Find all integers{" "}
                <span className="text-primary font-semibold">n &gt; 1</span>{" "}
                such that <span className="text-primary">(n² + 2)</span> divides{" "}
                <span className="text-primary">(n³ + 3)</span>.
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => setShowHint((v) => !v)}
                  data-ocid="problems.toggle"
                >
                  <Lightbulb size={14} className="text-primary" />
                  <span>Hint</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${showHint ? "rotate-180" : ""}`}
                  />
                </button>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-sm text-muted-foreground pl-5 border-l border-primary/30"
                  >
                    Work modulo n² + 2. Since n² ≡ −2 (mod n²+2), multiply by n
                    to get n³ ≡ −2n. So n³+3 ≡ 3−2n (mod n²+2). Condition
                    becomes (n²+2) | (3−2n).
                  </motion.div>
                )}

                <button
                  type="button"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => setShowSolution((v) => !v)}
                  data-ocid="problems.toggle"
                >
                  <Eye size={14} className="text-primary" />
                  <span>Solution</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${showSolution ? "rotate-180" : ""}`}
                  />
                </button>
                {showSolution && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-sm text-muted-foreground pl-5 border-l border-primary/30"
                  >
                    For large |n|, n²+2 &gt; |3−2n|, so 3−2n = 0 has no integer
                    solution. Checking small values:{" "}
                    <span className="text-primary font-mono">n = 3</span> works
                    (11 | 30). Answer:{" "}
                    <span className="text-primary font-semibold">n = 3</span>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Problem Archive */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <h3 className="font-serif text-xl font-semibold text-foreground mb-5">
              Problem Archive
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {ARCHIVE_PROBLEMS.map((p, i) => (
                <div
                  key={p.id}
                  className="card-hover p-5 rounded-lg border border-border"
                  style={{ background: "oklch(var(--card))" }}
                  data-ocid={`problems.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-medium text-primary tracking-wider uppercase">
                      {p.category}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[9px] ${DIFFICULTY_STYLES[p.difficulty] ?? ""}`}
                    >
                      {p.difficulty}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground leading-snug mb-3 font-mono">
                    {p.statement}
                  </p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      className="text-[11px] text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                      onClick={() => toggleArchiveHint(p.id)}
                      data-ocid={`problems.toggle.${i + 1}`}
                    >
                      <Lightbulb size={11} /> Hint
                    </button>
                    <button
                      type="button"
                      className="text-[11px] text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                      onClick={() => toggleArchiveSolution(p.id)}
                      data-ocid={`problems.toggle.${i + 1}`}
                    >
                      <Eye size={11} /> Solution
                    </button>
                  </div>
                  {archiveHints[p.id] && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-xs text-muted-foreground border-l border-primary/30 pl-3"
                    >
                      {p.hint}
                    </motion.div>
                  )}
                  {archiveSolutions[p.id] && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 text-xs text-muted-foreground border-l border-primary/30 pl-3"
                    >
                      {p.solution}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

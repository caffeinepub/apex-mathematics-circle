import { CheckCircle2, Circle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const MCQ_PROBLEMS = [
  {
    id: "mcq-algebra-1",
    number: "01",
    category: "Algebra — Killer",
    question:
      "Let a,b,c > 0 with abc = 1. Find the minimum value of (a³)/(b+c) + (b³)/(c+a) + (c³)/(a+b).",
    options: ["1/2", "1", "3/2", "2"],
    answer: 2,
    explanation:
      "By Chebyshev and AM-GM, the minimum is at a=b=c=1 giving 3·(1/2) = 3/2.",
  },
  {
    id: "mcq-combo-1",
    number: "02",
    category: "Combinatorics",
    question:
      "Let S ⊆ {1,...,20} with no two elements differing by 1 or 2. What is the max |S|?",
    options: ["6", "7", "8", "9"],
    answer: 1,
    explanation:
      "Take S = {1, 4, 7, 10, 13, 16, 19} — seven elements each differing by 3. Optimal.",
  },
  {
    id: "mcq-algebra-2",
    number: "03",
    category: "Algebra",
    question:
      "Let a+b+c=1, a,b,c>0. The minimum value of a/(1−a) + b/(1−b) + c/(1−c) is?",
    options: ["2", "3/2", "3", "6"],
    answer: 1,
    explanation:
      "Since 1−a = b+c etc., this equals Nesbitt's sum a/(b+c)+b/(c+a)+c/(a+b) ≥ 3/2 by Nesbitt's inequality, achieved at a=b=c=1/3.",
  },
];

export default function MCQSection() {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <section id="mcq" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Challenge</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Killer MCQ Challenge
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            These problems filter the top 1%. Can you solve them under
            competition pressure?
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {MCQ_PROBLEMS.map((prob, qi) => (
            <motion.div
              key={prob.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: qi * 0.12 }}
              className="p-6 rounded-xl border border-border flex flex-col"
              style={{ background: "oklch(var(--card))" }}
              data-ocid={`mcq.item.${qi + 1}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-serif text-4xl font-bold text-gradient-gold opacity-60">
                  {prob.number}
                </span>
                <span className="text-[10px] text-primary tracking-wider uppercase border border-primary/25 px-2 py-0.5 rounded">
                  {prob.category}
                </span>
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-5 font-mono flex-1">
                {prob.question}
              </p>

              <div className="flex flex-col gap-2 mb-5">
                {prob.options.map((opt, oi) => {
                  const isSelected = selected[prob.id] === oi;
                  const isCorrect = oi === prob.answer;
                  const isRevealed = revealed[prob.id];
                  return (
                    <button
                      key={`${prob.id}-opt-${oi}`}
                      type="button"
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border text-sm transition-all text-left ${
                        isRevealed && isCorrect
                          ? "border-primary/50 text-primary"
                          : isRevealed && isSelected && !isCorrect
                            ? "border-destructive/50 text-destructive"
                            : isSelected
                              ? "border-primary/40 text-foreground"
                              : "border-border text-muted-foreground hover:border-primary/25 hover:text-foreground"
                      }`}
                      style={{
                        background:
                          isRevealed && isCorrect
                            ? "oklch(var(--gold) / 0.08)"
                            : isSelected
                              ? "oklch(var(--accent))"
                              : "transparent",
                      }}
                      onClick={() =>
                        !isRevealed &&
                        setSelected((prev) => ({ ...prev, [prob.id]: oi }))
                      }
                      data-ocid={`mcq.radio.${qi + 1}`}
                    >
                      {isRevealed && isCorrect ? (
                        <CheckCircle2
                          size={14}
                          className="text-primary flex-shrink-0"
                        />
                      ) : (
                        <Circle
                          size={14}
                          className="flex-shrink-0 opacity-50"
                        />
                      )}
                      <span className="font-medium mr-1">
                        {["A", "B", "C", "D"][oi]}.
                      </span>{" "}
                      {opt}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-outline-gold py-2 px-4 rounded-lg text-sm font-medium"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [prob.id]: true }))
                }
                data-ocid={`mcq.submit_button.${qi + 1}`}
              >
                Reveal Answer
              </button>

              {revealed[prob.id] && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 rounded-lg border border-primary/20 text-xs text-muted-foreground leading-relaxed"
                  style={{ background: "oklch(var(--gold) / 0.05)" }}
                >
                  {prob.explanation}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

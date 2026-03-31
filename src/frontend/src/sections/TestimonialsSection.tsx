import { Quote } from "lucide-react";
import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    id: "testimonial-rohan",
    quote:
      "Apex transformed how I think about problems. The weekly sessions pushed me beyond textbooks — I finally understand what mathematical thinking actually means.",
    name: "Rohan M.",
    grade: "Grade 11",
    initials: "RM",
  },
  {
    id: "testimonial-priya",
    quote:
      "I cleared IOQM after just 3 months with Apex. The problem quality here is unmatched — genuinely olympiad-level with proper guidance on proof writing.",
    name: "Priya S.",
    grade: "Grade 12",
    initials: "PS",
  },
  {
    id: "testimonial-arjun",
    quote:
      "The research guidance helped me write my first math paper. It feels like a MIT-level program for high schoolers. My university applications are completely transformed.",
    name: "Arjun K.",
    grade: "Grade 10",
    initials: "AK",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            From Our Members
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card-hover p-7 rounded-xl border border-border flex flex-col"
              style={{ background: "oklch(var(--card))" }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <Quote size={24} className="text-primary opacity-40 mb-4" />
              <p className="text-muted-foreground leading-relaxed flex-1 text-sm mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-xs"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(var(--gold-light)), oklch(var(--gold-deep)))",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-primary">{t.grade}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

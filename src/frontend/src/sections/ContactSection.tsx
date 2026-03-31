import { Mail } from "lucide-react";
import { motion } from "motion/react";
import { SiInstagram, SiLinkedin, SiX } from "react-icons/si";

export default function ContactSection() {
  return (
    <section id="contact" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="section-label mb-4">Contact</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mb-10">
            Have questions about programs, membership, or collaboration? Reach
            out — we respond to every serious inquiry.
          </p>

          <div className="flex flex-col items-center gap-6">
            <a
              href="mailto:apex.mathcircle@gmail.com"
              className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              data-ocid="contact.link"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(var(--gold) / 0.10)" }}
              >
                <Mail size={18} className="text-primary" />
              </div>
              <span className="font-medium group-hover:underline underline-offset-4">
                apex.mathcircle@gmail.com
              </span>
            </a>

            <div className="flex items-center gap-4">
              {[
                { Icon: SiInstagram, href: "#", label: "Instagram" },
                { Icon: SiX, href: "#", label: "X (Twitter)" },
                { Icon: SiLinkedin, href: "#", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.link"
                  className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                  style={{ background: "oklch(var(--card))" }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div
              className="mt-6 p-6 rounded-xl border w-full"
              style={{
                background: "oklch(var(--card))",
                borderColor: "oklch(var(--gold) / 0.15)",
              }}
            >
              <p className="font-serif text-xl text-foreground italic mb-1">
                &ldquo;Think Deeper. Solve Harder. Rise Higher.&rdquo;
              </p>
              <p className="text-xs text-primary tracking-widest uppercase">
                Apex Mathematics Circle
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

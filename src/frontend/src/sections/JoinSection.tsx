import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitApplication } from "../hooks/useQueries";

const INTERESTS = [
  "Algebra",
  "Number Theory",
  "Geometry",
  "Combinatorics",
  "Olympiad Training",
  "Research",
];

const BENEFITS = [
  "Weekly sessions with national-level problem solvers",
  "IMO & IOQM-level problem sets with full solutions",
  "Research mentorship and paper writing support",
  "A community that takes mathematics seriously",
];

export default function JoinSection() {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [email, setEmail] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const { mutate, isPending, isSuccess } = useSubmitApplication();

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !grade || !email) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const interests = selectedInterests.join(", ") || "General";
    mutate(
      { name, grade, interests, email },
      {
        onSuccess: () =>
          toast.success("Application submitted! We'll be in touch soon."),
        onError: (err) =>
          toast.error(err.message || "Submission failed. Please try again."),
      },
    );
  };

  return (
    <section id="join" className="section-divider py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left motivational copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">Join Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Start Your
              <span className="text-gradient-gold"> Journey</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Apex Mathematics Circle is selective — not to be exclusive, but
              because genuine mathematical growth requires a community of
              equally committed minds.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether you&apos;re aiming for IOQM, AMC, research publications,
              or simply want to think more deeply about mathematics — if you are
              serious about the craft, there is a place for you here.
            </p>

            <div className="flex flex-col gap-4">
              {BENEFITS.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ background: "oklch(var(--gold))" }}
                  />
                  <span className="text-sm text-muted-foreground">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div
              className="p-8 rounded-2xl border"
              style={{
                background: "oklch(var(--navy-form))",
                borderColor: "oklch(var(--navy-raised))",
              }}
              data-ocid="join.panel"
            >
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-ocid="join.success_state"
                >
                  <CheckCircle2 size={48} className="text-primary mb-4" />
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                    Application Received
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for applying. We&apos;ll review your application
                    and reach out shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-2">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      Apply to Join Apex
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      All fields required unless marked optional
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="join-name"
                      className="text-xs text-muted-foreground tracking-wide uppercase"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="join-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground/50"
                      data-ocid="join.input"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="join-grade"
                      className="text-xs text-muted-foreground tracking-wide uppercase"
                    >
                      Grade
                    </Label>
                    <Select value={grade} onValueChange={setGrade}>
                      <SelectTrigger
                        id="join-grade"
                        className="bg-card border-border text-foreground"
                        data-ocid="join.select"
                      >
                        <SelectValue placeholder="Select grade" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        {["9", "10", "11", "12"].map((g) => (
                          <SelectItem
                            key={g}
                            value={g}
                            className="text-foreground"
                          >
                            Grade {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2.5">
                    <Label className="text-xs text-muted-foreground tracking-wide uppercase">
                      Interests (optional)
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {INTERESTS.map((interest) => (
                        <div key={interest} className="flex items-center gap-2">
                          <Checkbox
                            id={`interest-${interest}`}
                            checked={selectedInterests.includes(interest)}
                            onCheckedChange={() => toggleInterest(interest)}
                            className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                            data-ocid="join.checkbox"
                          />
                          <label
                            htmlFor={`interest-${interest}`}
                            className="text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                          >
                            {interest}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="join-email"
                      className="text-xs text-muted-foreground tracking-wide uppercase"
                    >
                      Email
                    </Label>
                    <Input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground/50"
                      data-ocid="join.input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="btn-gold w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    data-ocid="join.submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />{" "}
                        Submitting...
                      </>
                    ) : (
                      <>
                        Apply to Join Apex <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

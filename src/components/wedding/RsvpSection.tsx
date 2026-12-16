import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Mail } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { isValidEmail } from "@/lib/validation";

const RsvpSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const [errorMessage, setErrorMessage] = useState<"rsvpInvalid" | null>(null);
  const [form, setForm] = useState({ name: "", email: "", attending: true, guests: 1, message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!form.name.trim() || !isValidEmail(form.email) || !Number.isInteger(form.guests) || form.guests < 1 || form.guests > 5) {
      setErrorMessage("rsvpInvalid");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="flex flex-col items-center justify-center px-5 bg-secondary/45 border-y border-border/60">
      <div ref={ref} className={`w-full max-w-sm scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7 text-center">{submitted ? t.replyTitle : t.rsvp}</h2>

        {submitted ? (
          <motion.div
            role="status"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-xl p-7 border border-border text-center shadow-[0_8px_28px_hsl(28_18%_14%/0.05)]"
          >
            <div className="w-12 h-12 rounded-full bg-line-green/12 flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-line-green" aria-hidden="true">
                <motion.circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeOpacity="0.35"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M10 16.5 L14 20.5 L22 12.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-2">{t.thanks.replace("{name}", form.name.trim())}</h3>
            <p className="text-muted-foreground text-sm font-sans-body leading-relaxed mb-5">
              {t.rsvpSoon}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-border text-xs font-sans-body font-medium text-foreground hover:bg-muted transition-colors"
            >
              {t.rsvpEdit}
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 border border-border shadow-[0_8px_28px_hsl(28_18%_14%/0.05)]">
            <div className="space-y-5 min-w-0">
              <div>
                <label htmlFor="rsvp-name" className="text-sm font-sans-body font-medium text-foreground block mb-1.5">
                  {t.name}
                </label>
                <input
                  type="text"
                  id="rsvp-name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground font-sans-body text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-colors"
                  placeholder={t.nameHint}
                />
              </div>

              <div>
                <label htmlFor="rsvp-email" className="text-sm font-sans-body font-medium text-foreground mb-1.5 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                  <span>{t.email}</span>
                </label>
                <input
                  type="email"
                  id="rsvp-email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground font-sans-body text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <p id="attendance-label" className="text-sm font-sans-body font-medium text-foreground block mb-2">
                  {t.attendance}
                </p>
                <div className="flex gap-2.5" role="group" aria-labelledby="attendance-label">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      aria-pressed={form.attending === val}
                      onClick={() => setForm({ ...form, attending: val })}
                      className={`flex-1 min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-sans-body font-medium border transition-colors ${
                        form.attending === val
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-muted-foreground border-border hover:bg-muted/60 hover:text-foreground"
                      }`}
                    >
                      {val ? t.accept : t.decline}
                    </button>
                  ))}
                </div>
              </div>

              {form.attending && (
                <div>
                  <p id="rsvp-guests-label" className="text-sm font-sans-body font-medium text-foreground block mb-1.5">
                    {t.guests}
                  </p>
                  <Select
                    value={String(form.guests)}
                    onValueChange={(guests) => setForm({ ...form, guests: Number(guests) })}
                  >
                    <SelectTrigger
                      id="rsvp-guests"
                      aria-labelledby="rsvp-guests-label"
                      className="min-h-[44px] h-auto w-full rounded-lg border-input bg-background px-3.5 py-2.5 font-sans-body text-sm text-foreground focus:ring-ring/30 focus:ring-offset-0"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} {n === 1 ? t.person : t.people}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <label htmlFor="rsvp-message" className="text-sm font-sans-body font-medium text-foreground block mb-1.5">
                  {t.message}
                </label>
                <textarea
                  id="rsvp-message"
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-foreground font-sans-body text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-y transition-colors"
                  placeholder={t.messageHint}
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-sm text-destructive font-medium">
                  {t[errorMessage]}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] bg-primary text-primary-foreground py-3 rounded-lg text-sm font-sans-body font-semibold hover:opacity-90 transition-opacity"
              >
                {t.send}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default RsvpSection;

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "hiring",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      toast({ title: "Email", description: PROFILE.email });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in your name, email, and message.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error: dbError } = await supabase.from("contacts").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          topic: formData.topic,
          message: formData.message.trim(),
        },
      ]);

      if (dbError) throw dbError;

      const { error: emailError } = await supabase.functions.invoke(
        "send-contact-email",
        {
          body: {
            name: formData.name.trim(),
            email: formData.email.trim(),
            topic: formData.topic,
            message: formData.message.trim(),
          },
        }
      );

      if (emailError) {
        console.error("Email notification warning:", emailError);
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", topic: "hiring", message: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Contact form error:", error);
      toast({
        title: "Could not submit via form",
        description: `Please email directly at ${PROFILE.email}`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-10 sm:py-14">
      <div className="mx-auto max-w-[78ch] px-4 sm:px-6">
        <hr className="mb-12 border-border/80" />

        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            find me around the web
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            always open to talking about engineering roles, security-critical builds,
            or interesting problems. reach out directly or send a quick note below.
          </p>

          {/* Inline Editorial Social Slash Row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-sm">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="dotted-link"
            >
              github
            </a>
            <span className="text-muted-foreground">/</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="dotted-link"
            >
              linkedin
            </a>
            <span className="text-muted-foreground">/</span>
            <a
              href={PROFILE.x}
              target="_blank"
              rel="noopener noreferrer"
              className="dotted-link"
            >
              twitter
            </a>
            <span className="text-muted-foreground">/</span>
            <a href={`mailto:${PROFILE.email}`} className="dotted-link">
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="ml-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  copy
                </>
              )}
            </button>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="font-mono text-xs text-foreground dotted-link cursor-pointer"
            >
              {showForm ? "hide message form ↑" : "or send a message directly →"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="mt-4 space-y-4 rounded-xl border border-border bg-card/60 p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name" className="font-mono text-xs">
                    name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Alex Rivera"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    className="h-10 bg-background/70"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email" className="font-mono text-xs">
                    email
                  </Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    className="h-10 bg-background/70"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message" className="font-mono text-xs">
                  message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Share role details, scope, or timeline..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  className="resize-none bg-background/70"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                size="sm"
                className="h-10 gap-2 rounded-full px-5 font-mono text-xs"
              >
                {isSubmitting ? (
                  "sending..."
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    send message
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

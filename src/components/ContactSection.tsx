import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const { toast } = useToast();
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
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast({
        title: "Email",
        description: PROFILE.email,
      });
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
        description: "Thanks for reaching out — I'll respond shortly.",
      });
      setFormData({ name: "", email: "", topic: "hiring", message: "" });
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
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                05 / Contact
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
                Let's build something reliable.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Open to full-time Full-Stack, Blockchain, and AI-Agent engineering roles,
                security reviews, and high-velocity product builds.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card/65 p-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-foreground hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="h-9 w-9"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card/65 p-4 backdrop-blur-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Phone / WhatsApp
                  </p>
                  <a
                    href="tel:+917069779720"
                    className="text-sm font-medium text-foreground hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card/65 p-4 backdrop-blur-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Location
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <Button variant="outline" size="sm" className="h-10 gap-2 rounded-full px-4" asChild>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </Button>
              <Button variant="outline" size="sm" className="h-10 gap-2 rounded-full px-4" asChild>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="rounded-xl border border-border/80 bg-card/70 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-foreground">
              Send a Direct Inquiry
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Messages route straight to my inbox.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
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
                    className="h-11 bg-background/65"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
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
                    className="h-11 bg-background/65"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-topic">Topic</Label>
                <Select
                  value={formData.topic}
                  onValueChange={(value) =>
                    setFormData((p) => ({ ...p, topic: value }))
                  }
                >
                  <SelectTrigger id="contact-topic" className="h-11 bg-background/65">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hiring">Full-Time Role / Interview</SelectItem>
                    <SelectItem value="blockchain">Solana / EVM Protocol Build</SelectItem>
                    <SelectItem value="ai-agents">AI-Agent Infrastructure</SelectItem>
                    <SelectItem value="fullstack">Full-Stack Product / Contract</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share role details, scope, or timeline..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  className="resize-none bg-background/65"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Video,
  Handshake,
  Youtube,
  Github,
  Linkedin,
  Instagram,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const SUPABASE_URL = "https://hxdvbrbwdmgtmlvnceco.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4ZHZicmJ3ZG1ndG1sdm5jZWNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4MzE5NjIsImV4cCI6MjA4NDQwNzk2Mn0.s9MZS3BbaAnaKACNeRIFkJK4FF_v_fy-JTw8TKpN2io";

export function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const inquiryTypes = [
  { id: "development", label: "Development Project", icon: Code2 },
  { id: "brand", label: "Brand Collaboration", icon: Video },
  { id: "event", label: "Event Coverage", icon: Handshake },
];

export const socialLinks = [
  { name: "YouTube", icon: Youtube, url: "https://www.youtube.com/@newa-pasa" },
  { name: "GitHub", icon: Github, url: "https://github.com/ShreejanPrajapati" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/shreejan-prajapati-26ba05266/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/shreejanpasa/",
  },
  {
    name: "TikTok",
    icon: TikTokIcon,
    url: "https://www.tiktok.com/@newapasaofficial",
  },
];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiryType: "development",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const selectedInquiryLabel =
    inquiryTypes.find((t) => t.id === form.inquiryType)?.label ??
    "Development Project";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      toast({
        title: "Missing required fields",
        description: "Please fill in your name, email address, and message.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const dbRes = await fetch(`${SUPABASE_URL}/rest/v1/contact_submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          email,
          inquiry_type: form.inquiryType,
          message,
        }),
      });

      if (!dbRes.ok) {
        throw new Error("Failed to save contact submission");
      }

      const emailRes = await fetch(
        `${SUPABASE_URL}/functions/v1/send-contact-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            name,
            email,
            inquiryType: form.inquiryType,
            message,
          }),
        }
      );

      if (!emailRes.ok) {
        throw new Error("Failed to send contact email");
      }

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setForm({
        name: "",
        email: "",
        inquiryType: "development",
        message: "",
      });
    } catch (err) {
      console.error("Submission error:", err);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
                Let's Work Together
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you need a custom WordPress theme, a React application, brand collaboration, or event coverage, I'd love to hear from you. Let's create something meaningful together.
              </p>

              <div className="space-y-4 mb-10" role="radiogroup" aria-label="Inquiry type">
                {inquiryTypes.map((item) => {
                  const selected = form.inquiryType === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      whileHover={{ x: 5 }}
                      onClick={() => setForm({ ...form, inquiryType: item.id })}
                      className={`w-full text-left flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer ${
                        selected
                          ? "bg-primary/10 border-primary"
                          : "bg-card border-border hover:border-primary/50"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selected ? "bg-primary" : "bg-secondary"
                        }`}
                      >
                        <item.icon
                          className={`w-5 h-5 ${
                            selected
                              ? "text-primary-foreground"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <span
                        className={`font-medium ${
                          selected ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Or connect with me on social media
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      aria-label={social.name}
                      className="w-11 h-11 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all"
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form
                onSubmit={handleSubmit}
                className="bg-card p-8 rounded-2xl border border-border"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-xs text-muted-foreground pb-3 border-b border-border">
                    <span>Inquiry Type</span>
                    <span className="font-medium text-primary">
                      {selectedInquiryLabel}
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Your Name <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="bg-background"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="bg-background"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Your Message <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project or idea..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      className="bg-background resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90 gap-2"
                  >
                    {submitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

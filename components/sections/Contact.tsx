"use client";
import { useRef, useState } from "react";
import {
  ArrowRight,
  Code2,
  Download,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CONTACT_ENTRIES } from "@/data/portfolio";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  RESUME_PATH,
} from "@/constants";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContactEntry } from "@/types";

type Status = "idle" | "sending" | "success" | "error";

const ICONS: Record<ContactEntry["id"], React.ReactNode> = {
  email: <Mail className="w-4 h-4 text-accent" />,
  github: <GitHubIcon className="w-4 h-4 text-accent" />,
  linkedin: <LinkedInIcon className="w-4 h-4 text-accent" />,
  leetcode: <Code2 className="w-4 h-4 text-accent" />,
  phone: <Phone className="w-4 h-4 text-accent" />,
};

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const emailjs = await import("@emailjs/browser");
      emailjs.init(EMAILJS_PUBLIC_KEY);
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!
      );
      setStatus("success");
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const btnLabel = {
    idle: "Send Message",
    sending: "Sending...",
    success: "Message Sent",
    error: "Failed to Send — Try Again",
  }[status];

  const btnStateClasses = {
    idle: "bg-text-1 hover:bg-accent shadow-[0_4px_14px_rgba(9,9,11,0.16)] hover:shadow-[0_8px_24px_rgba(79,70,229,0.3)]",
    sending: "bg-text-1 opacity-80 cursor-not-allowed",
    success: "bg-emerald shadow-[0_8px_24px_rgba(5,150,105,0.28)]",
    error: "bg-red-600 shadow-[0_8px_24px_rgba(220,38,38,0.28)]",
  }[status];

  const inputClass =
    "w-full font-sans text-[14.5px] text-text-1 bg-bg border border-black/[0.08] rounded-xl px-4 py-3 outline-none transition-all focus:bg-surface focus:border-accent focus:ring-3 focus:ring-accent/10 placeholder:text-text-3";

  return (
    <section
      id="contact"
      className="bg-bg py-24 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[580px] mx-auto mb-14">
          <SectionLabel>Get In Touch</SectionLabel>
          <SectionHeading
            align="center"
            sub="Looking for an AI Engineer or Full-Stack Developer to build intelligent products end-to-end? Let's connect."
          >
            Let&apos;s build something <em className="italic">remarkable</em>
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
          {/* Direct Links & Resume Card */}
          <div className="space-y-3">
            {CONTACT_ENTRIES.map((entry) => (
              <a
                key={entry.id}
                href={entry.href}
                target={entry.href.startsWith("http") ? "_blank" : undefined}
                rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl bg-surface border border-black/[0.08] px-5 py-4 hover:border-accent/30 hover:translate-x-1 hover:shadow-[0_8px_24px_rgba(9,9,11,0.05)] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-soft border border-accent/15 flex items-center justify-center shrink-0">
                  {ICONS[entry.id]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-text-3">
                    {entry.label}
                  </div>
                  <div className="text-[14px] font-medium text-text-1 truncate mt-0.5">
                    {entry.value}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-text-3 group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            ))}

            {/* Downloadable Resume Banner */}
            <a
              href={RESUME_PATH}
              download="Vamshi_Shyamala_Resume.pdf"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-text-1 text-white px-5 py-4 hover:bg-accent transition-all duration-200 shadow-[0_6px_20px_rgba(9,9,11,0.14)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Download className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-[14px] font-medium">
                    Download Latest Resume
                  </div>
                  <div className="font-mono text-[11px] text-white/70">
                    Vamshi_Shyamala_Resume.pdf · AI &amp; Full-Stack
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </a>
          </div>

          {/* EmailJS Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-surface border border-black/[0.08] p-6 sm:p-8 shadow-[0_6px_24px_rgba(9,9,11,0.04)] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[13px] font-medium text-text-2 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="from_name"
                  type="text"
                  placeholder="Your name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[13px] font-medium text-text-2 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="from_email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[13px] font-medium text-text-2 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role, project, or collaboration"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[13px] font-medium text-text-2 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about the team, product, or problem you're solving..."
                required
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className={`w-full inline-flex items-center justify-center gap-2 text-[14.5px] font-medium text-white px-6 py-3.5 rounded-xl transition-all duration-200 cursor-pointer ${btnStateClasses}`}
            >
              <Send className="w-4 h-4" />
              {btnLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

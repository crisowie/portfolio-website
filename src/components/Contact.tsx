"use client";

import { useState, type FormEvent } from "react";
import { Building2, Check, Copy, Globe, Mail, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setError(
          data?.error ?? "Unable to send your message right now. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <SectionHeader
        index="05 // Contact"
        title="Let's Build Something Practical"
        subtitle="Looking to build a product, integrate payments or external APIs, or automate operational workflows? Reach out directly."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Direct Channels
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Available for fullstack engineering, AI automation workflows, and
              product architecture engagements via {profile.brand}.
            </p>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-lg border border-white/[0.08] bg-zinc-950 px-4 py-3 text-left font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-emerald-400" />
                  {profile.email}
                </span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-zinc-500" />
                )}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.brandUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-950 px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-zinc-100"
                >
                  <Building2 className="h-4 w-4 text-emerald-400" />
                  <span>OTAX Tech</span>
                </a>
                <a
                  href={profile.contacts}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-950 px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-zinc-100"
                >
                  <Globe className="h-4 w-4" />
                  <span>Contacts</span>
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-950 px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-zinc-100"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-950 px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-zinc-100"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6">
            {submitted ? (
              <div className="flex flex-col items-start gap-3 py-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  Thank you for reaching out
                </h3>
                <p className="text-sm text-zinc-400">
                  Thanks, <span className="text-zinc-200">{name}</span>. We have
                  received your message and will get back to you soon.
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setError(null);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="rounded-lg border border-white/[0.1] px-4 py-2 text-xs text-zinc-300 hover:bg-white/[0.05]"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-white/[0.1] bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-white/[0.1] bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your product, system integration, or automation workflow..."
                    className="w-full resize-none rounded-lg border border-white/[0.1] bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-emerald-500/60"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

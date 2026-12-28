import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CircleAlert, CircleCheck, LoaderCircle, Mail, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "./icons";
import { Reveal, Section, SectionHeading, TerminalWindow } from "./ui";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "w-full rounded-[4px] border border-line bg-bg px-3.5 py-2.5 font-sans text-[15px] text-fg placeholder:text-subtle transition focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_20%,transparent)] focus:outline-none";

function Field({ flag, children, className = "" }) {
  return (
    <label className={`grid gap-1.5 ${className}`}>
      <span className="text-xs text-subtle"><span className="text-accent-2">--</span>{flag}</span>
      {children}
    </label>
  );
}

export function Contact({ contact, socialLinks, user }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const email = socialLinks.find(link => link.label === "Email");

  const channels = [
    { ...email, Icon: Mail },
    { ...socialLinks.find(link => link.label === "LinkedIn"), Icon: LinkedinIcon },
    { ...socialLinks.find(link => link.label === "GitHub"), Icon: GithubIcon },
    { ...socialLinks.find(link => link.label === "YouTube"), Icon: YoutubeIcon },
    { ...contact.phone, Icon: Phone },
  ];

  const onChange = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    const name = form.name.trim();
    const from = form.email.trim();
    const subject = form.subject.trim() || "Portfolio contact";
    const message = form.message.trim();
    if (!name || !from || !message) {
      setStatus({ type: "error", message: "Please add your name, email and message." });
      return;
    }

    setStatus({ type: "sending", message: "Sending your message…" });
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email.value}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: from, subject, message, _subject: subject, _template: "table", _captcha: "false" }),
      });
      if (!res.ok) throw new Error("Message send failed");
      setForm(EMPTY_FORM);
      setStatus({ type: "success", message: "Message sent — thanks for reaching out!" });
    } catch {
      setStatus({ type: "error", message: "Couldn't send right now. Please email me directly instead." });
    }
  };

  const sending = status.type === "sending";

  return (
    <Section id="Contact">
      <SectionHeading index={7} label="Contact" title="Let's build" highlight="something great." description={contact.description} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div className="space-y-3">
          {channels.map(({ label, value, href, Icon }, i) => (
            <Reveal key={label} delay={0.05 * i}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-md border border-line bg-surface p-4 transition-colors hover:border-accent/50"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-[4px] border border-line bg-surface-2 text-muted transition-colors group-hover:text-accent">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-subtle">{label.toLowerCase()}</span>
                  <span className="block truncate font-medium">{value}</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <TerminalWindow title={`~/${user} — send_message.sh`} bodyClassName="p-5 sm:p-6">
            <form onSubmit={onSubmit}>
              <p className="mb-5"><span className="text-accent-2">$</span> ./send_message.sh <span className="text-subtle"></span></p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field flag="name">
                  <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" className={inputClass} />
                </Field>
                <Field flag="email">
                  <input name="email" type="email" value={form.email} onChange={onChange} required placeholder="you@company.com" className={inputClass} />
                </Field>
                <Field flag="subject" className="sm:col-span-2">
                  <input name="subject" value={form.subject} onChange={onChange} placeholder="Job opportunity, project inquiry…" className={inputClass} />
                </Field>
                <Field flag="message" className="sm:col-span-2">
                  <textarea name="message" rows={5} value={form.message} onChange={onChange} required placeholder="Tell me about your project…" className={`${inputClass} resize-y`} />
                </Field>
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 font-mono text-sm font-semibold text-on-accent shadow-[0_0_30px_-8px_var(--color-accent)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={15} />}
                {sending ? "transmitting…" : "[ execute ]"}
              </button>
              <AnimatePresence>
                {(status.type === "success" || status.type === "error") && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 flex items-center gap-2 whitespace-pre-wrap text-sm ${status.type === "success" ? "text-accent" : "text-red-600 dark:text-red-400"}`}
                  >
                    {status.type === "success" ? <CircleCheck size={16} /> : <CircleAlert size={16} />}
                    {status.type === "success" ? "[  OK  ] " : "[ FAIL ] "}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </TerminalWindow>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer({ person, socialLinks }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <p className="font-mono text-xs"><span className="text-accent">EOF</span> · © {new Date().getFullYear()} {person.fullName} · {person.location}</p>
        <div className="flex gap-5">
          {socialLinks.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="font-mono text-xs transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

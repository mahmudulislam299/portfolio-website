import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CircleAlert, CircleCheck, LoaderCircle, Mail, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, Section, SectionHeading } from "./ui";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg placeholder:text-subtle transition focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none";

export function Contact({ contact, socialLinks }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const email = socialLinks.find(link => link.label === "Email");

  const channels = [
    { ...email, Icon: Mail },
    { ...socialLinks.find(link => link.label === "LinkedIn"), Icon: LinkedinIcon },
    { ...socialLinks.find(link => link.label === "GitHub"), Icon: GithubIcon },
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
    <Section id="Contact" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading label="Contact" title="Let's build" highlight="something great." description={contact.description} />
          <div className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon }, i) => (
              <Reveal key={label} delay={0.05 * i}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-muted transition-colors group-hover:text-accent">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-subtle">{label}</span>
                    <span className="block truncate text-sm font-medium">{value}</span>
                  </span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-black/5 sm:p-8">
            <h3 className="mb-6 text-xl font-semibold tracking-tight">Send a message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                Name
                <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Email
                <input name="email" type="email" value={form.email} onChange={onChange} required placeholder="you@company.com" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Subject
                <input name="subject" value={form.subject} onChange={onChange} placeholder="Job opportunity, project inquiry…" className={inputClass} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Message
                <textarea name="message" rows={5} value={form.message} onChange={onChange} required placeholder="Tell me about your project…" className={`${inputClass} resize-y`} />
              </label>
            </div>
            <button
              type="submit"
              disabled={sending}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3.5 font-medium text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={16} />}
              {sending ? "Sending…" : "Send message"}
            </button>
            <AnimatePresence>
              {(status.type === "success" || status.type === "error") && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                    status.type === "success" ? "bg-green-500/10 text-green-700 dark:text-green-400" : "bg-red-500/10 text-red-700 dark:text-red-400"
                  }`}
                >
                  {status.type === "success" ? <CircleCheck size={17} /> : <CircleAlert size={17} />}
                  {status.message}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer({ person, socialLinks }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {person.fullName} ({person.nickname}) · {person.location}</p>
        <div className="flex gap-5">
          {socialLinks.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

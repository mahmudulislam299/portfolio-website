import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CircleAlert, CircleCheck, Download, LoaderCircle, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "./icons";
import { ChipCard, Reveal, SdShell, Section, SectionHeading, TerminalWindow } from "./ui";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "w-full rounded-[4px] border border-line bg-bg px-3.5 py-2.5 font-sans text-[15px] text-fg placeholder:text-subtle transition focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_20%,transparent)] focus:outline-none";

const hex = (n, digits) => `0x${n.toString(16).toUpperCase().padStart(digits, "0")}`;

// CRC-16/CCITT-FALSE over the UTF-8 bytes of `text`, for the live frame preview.
function crc16(text) {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(text)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc;
}

// A form field: the visible label wraps its input, so the two are associated.
// `error` shows under the input; give the input aria-describedby={errorId(name)}.
const errorId = name => `contact-${name}-error`;
function Field({ label, name, error, children, className = "" }) {
  return (
    <label className={`grid gap-1.5 ${className}`}>
      <span className="font-sans text-sm font-medium text-muted">{label}</span>
      {children}
      {error && <span id={errorId(name)} className="font-sans text-[13px] text-red-700 dark:text-red-400">{error}</span>}
    </label>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Field-level problems with the form, keyed by field name. Empty when it can be sent.
function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email address, so I can reply.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "That email address doesn't look right. Check it for typos.";
  if (!message.trim()) errors.message = "Please write a message.";
  return errors;
}

const SEND_TIMEOUT_MS = 15000;

// Lets a long address wrap after the "@" on narrow screens instead of mid-word.
const breakAfterAt = value => {
  const at = value.indexOf("@");
  return at > 0 ? <>{value.slice(0, at + 1)}<wbr />{value.slice(at + 1)}</> : value;
};

// Contact channels drawn as the pinout of a connector header (J1).
function Connector({ pins }) {
  return (
    <ChipCard pins={false} className="overflow-hidden" innerClassName="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-4 py-2.5 font-mono text-[11px] text-subtle">
        <span><span className="text-accent">J1</span> · CONTACT_HEADER</span>
        <span>{pins.length}-pin · 2.54mm</span>
      </div>
      <ul className="relative flex flex-1 flex-col py-2">
        {/* The header's spine: every pin's pad sits on it. */}
        <span aria-hidden="true" className="absolute top-4 bottom-4 left-[29px] w-px bg-line" />
        {pins.map(({ label, value, href, Icon, brand }, i) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group relative flex min-w-0 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-accent/5"
            >
              <span
                aria-hidden="true"
                className={`relative grid size-[26px] shrink-0 place-items-center border-2 border-accent/70 bg-bg font-mono text-[10px] text-accent transition-shadow group-hover:bg-accent group-hover:text-on-accent group-hover:shadow-[0_0_14px_var(--color-accent)] ${i === 0 ? "rounded-[3px]" : "rounded-full"}`}
              >
                {i + 1}
              </span>
              <span className={`grid size-8 shrink-0 place-items-center rounded-[4px] ${brand ? `brand-tile ${brand}` : "border border-line bg-surface-2 text-muted transition-colors group-hover:text-accent"}`}>
                <Icon size={15} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] text-subtle">{label.toLowerCase()}</span>
                <span className="block text-[15px] font-medium [overflow-wrap:anywhere]">{breakAfterAt(value)}</span>
              </span>
              <ArrowUpRight size={15} className="shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </ChipCard>
  );
}

// What to reach out about, as an interrupt vector table. Picking one fills in the subject.
function Interrupts({ topics, onPick }) {
  return (
    <Reveal className="mt-12">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs text-subtle">
        <span><span className="text-accent-2">$</span> cat /proc/interrupts</span>
        <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
        <span className="hidden sm:inline">click one to raise it ↓</span>
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t, i) => (
          <button key={t.title} type="button" onClick={() => onPick(t.title)} className="min-w-0 text-left">
            <SdShell pins={8}>
              <span className="flex flex-1 flex-col p-4 pt-2.5">
                <span className="flex items-center justify-between font-mono text-[10px] tracking-wider text-subtle">
                  <span className="rounded-[3px] border border-accent/40 px-1.5 py-px text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">IRQ{String(i).padStart(2, "0")}</span>
                  <span className="text-accent-2">microSD · HC</span>
                </span>
                <span className="mt-2.5 block flex-1 rounded-[4px] border border-line bg-surface-2/70 px-3 py-2.5">
                  <span className="block text-sm font-medium">{t.title}</span>
                  <span className="block font-mono text-[11px] text-subtle">{t.detail}</span>
                </span>
                <span className="mt-2 flex items-center justify-between font-mono text-[10px] text-subtle">
                  <span>/dev/mmcblk{i}</span>
                  <span className="transition-colors group-hover:text-accent">raise ↵</span>
                </span>
              </span>
            </SdShell>
          </button>
        ))}
      </div>
    </Reveal>
  );
}

export function Contact({ contact, socialLinks, person, user, cv }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const email = socialLinks.find(link => link.label === "Email");

  const pins = [
    { ...email, Icon: Mail },
    { ...socialLinks.find(link => link.label === "LinkedIn"), Icon: LinkedinIcon, brand: "brand-linkedin" },
    { ...socialLinks.find(link => link.label === "GitHub"), Icon: GithubIcon, brand: "brand-github" },
    { ...socialLinks.find(link => link.label === "YouTube"), Icon: YoutubeIcon, brand: "brand-youtube" },
  ];

  // Live preview of the message as a serial frame: SOF | length | CRC-16 | EOF.
  const frame = useMemo(() => {
    const payload = [form.name, form.email, form.subject, form.message].join("\n");
    return { len: new TextEncoder().encode(form.message).length, crc: crc16(payload) };
  }, [form]);

  const mailtoHref = () => {
    const subject = form.subject.trim() || "Portfolio contact";
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    return `${email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onChange = e => {
    const { name, value } = e.target;
    setForm(current => ({ ...current, [name]: value }));
    if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }));
  };
  // Props that tie an input to its error message.
  const invalid = name => (errors[name] ? { "aria-invalid": true, "aria-describedby": errorId(name) } : {});

  const pickTopic = title => {
    setForm(current => ({ ...current, subject: title }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    formRef.current?.querySelector("textarea")?.focus({ preventScroll: true });
  };

  // Validate, then POST to FormSubmit. Three outcomes, each with a visible message:
  // field errors (nothing sent), success, or failure (with the email address as a backup).
  const onSubmit = async e => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = ["name", "email", "message"].find(k => found[k]);
    if (first) {
      setStatus({ type: "invalid", message: "Your message wasn't sent. Please fix the highlighted fields." });
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    const name = form.name.trim();
    const from = form.email.trim();
    const subject = form.subject.trim() || "Portfolio contact";
    const message = form.message.trim();

    setStatus({ type: "sending", message: "Sending your message…" });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email.value}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: from, subject, message, _subject: subject, _template: "table", _captcha: "false" }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      // FormSubmit answers 200 with success "false" when it rejects a message
      // (for example while the form is waiting for its one-time activation).
      if (!res.ok || String(data.success) === "false") throw new Error(data.message || `HTTP ${res.status}`);
      setForm(EMPTY_FORM);
      setStatus({ type: "success", message: `Message sent. Thanks, ${name}! I'll reply to ${from}.` });
    } catch {
      setStatus({ type: "error", message: "Your message couldn't be sent: the mail service didn't respond. It's still in the form, so nothing is lost." });
    } finally {
      clearTimeout(timer);
    }
  };

  const sending = status.type === "sending";

  return (
    <Section id="Contact">
      <SectionHeading index={8} label="Contact" title="Let's build" highlight="something great." description={contact.description} />
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
        <Reveal className="flex min-w-0 flex-col gap-4">
          <Connector pins={pins} />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-md border border-line bg-surface/60 px-4 py-3 font-mono text-[11px] text-subtle">
            <span className="flex items-center gap-2 text-accent">
              <span className="size-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
              LINK UP
            </span>
            <span>{person.location}</span>
            <span>UTC+6</span>
            <span className="text-muted">{person.availability.toLowerCase()}</span>
          </div>
          {cv && (
            <a href={cv} download className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-line bg-surface/60 px-4 py-3 font-mono text-sm transition-colors hover:border-accent/60 hover:text-accent">
              <Download size={15} /> Download CV (PDF)
            </a>
          )}
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <div ref={formRef} className="relative">
            {/* Call-out badge: this form is the main way to get in touch. */}
            <span className="blink-steady absolute -top-3 right-4 z-10 inline-flex items-center gap-2 rounded-[4px] bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-on-accent">
              <span className="size-1.5 rounded-full bg-on-accent" />
              fastest way to reach me
            </span>
            <div className="send-ring rounded-[7px] p-px">
            <TerminalWindow title={`~/${user} — send_message.sh`} className="border-0" bodyClassName="p-5 pt-7 sm:p-6 sm:pt-8">
              <form onSubmit={onSubmit} noValidate>
                <p className="mb-1"><span className="text-accent-2">$</span> ./send_message.sh <span className="text-subtle">--to {user}</span></p>
                <p className="mb-5 font-sans text-[15px] text-muted">Have a board to bring up, a product to ship or a role to fill? Drop a message and I'll get back to you.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" error={errors.name}>
                    <input name="name" autoComplete="name" value={form.name} onChange={onChange} required {...invalid("name")} placeholder="Your name" className={inputClass} />
                  </Field>
                  <Field label="Email" name="email" error={errors.email}>
                    <input name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required {...invalid("email")} placeholder="you@company.com" className={inputClass} />
                  </Field>
                  <Field label="Subject" className="sm:col-span-2">
                    <input name="subject" value={form.subject} onChange={onChange} placeholder="Job opportunity, project inquiry…" className={inputClass} />
                  </Field>
                  <Field label="Message" name="message" error={errors.message} className="sm:col-span-2">
                    <textarea name="message" rows={5} value={form.message} onChange={onChange} required {...invalid("message")} placeholder="Tell me about your board, product or role…" className={`${inputClass} resize-y`} />
                  </Field>
                </div>

                <p aria-hidden="true" className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-subtle">
                  <span className="mr-1">frame ▸</span>
                  <span className="rounded-[3px] border border-line px-1.5">SOF 0x7E</span>
                  <span className="rounded-[3px] border border-line px-1.5">LEN <span className="text-accent">{hex(frame.len, 4)}</span></span>
                  <span className="rounded-[3px] border border-line px-1.5">CRC16 <span className="text-accent-2">{hex(frame.crc, 4)}</span></span>
                  <span className="rounded-[3px] border border-line px-1.5">EOF 0x7E</span>
                </p>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 font-sans text-[15px] font-semibold text-on-accent shadow-[0_0_30px_-8px_var(--color-accent)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={15} />}
                  {sending ? "Sending…" : "Send message"}
                </button>
                <AnimatePresence>
                  {["success", "error", "invalid"].includes(status.type) && (
                    <motion.div
                      key={status.type}
                      role={status.type === "success" ? "status" : "alert"}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-4 font-sans text-sm ${status.type === "success" ? "text-accent" : "text-red-700 dark:text-red-400"}`}
                    >
                      <p className="flex items-start gap-2">
                        {status.type === "success" ? <CircleCheck size={16} className="mt-0.5 shrink-0" /> : <CircleAlert size={16} className="mt-0.5 shrink-0" />}
                        <span>{status.message}</span>
                      </p>
                      {status.type === "error" && (
                        <div className="mt-3 rounded-[4px] border border-line bg-surface-2/60 p-3 text-fg">
                          <p>
                            Please email me directly at{" "}
                            <a href={email.href} className="font-semibold text-accent underline underline-offset-2">{email.value}</a>
                            , or open your message in your mail app:
                          </p>
                          <a href={mailtoHref()} className="mt-2.5 inline-flex items-center gap-2 rounded-[4px] border border-accent/60 px-3.5 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-on-accent">
                            <Mail size={14} /> open in mail app
                          </a>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </TerminalWindow>
            </div>
          </div>
        </Reveal>
      </div>
      {contact.topics?.length > 0 && <Interrupts topics={contact.topics} onPick={pickTopic} />}
    </Section>
  );
}

// Social links that are shown in their brand colour.
const BRAND = { LinkedIn: "brand-linkedin", GitHub: "brand-github", YouTube: "brand-youtube" };

export function Footer({ person, socialLinks }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <p suppressHydrationWarning className="font-mono text-xs"><span className="text-accent">EOF</span> · © {new Date().getFullYear()} {person.fullName} · {person.location}</p>
        <div className="flex gap-5">
          {socialLinks.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={`font-mono text-xs transition-opacity ${BRAND[link.label] ? `${BRAND[link.label]} text-[var(--brand)] hover:opacity-80` : "transition-colors hover:text-accent"}`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

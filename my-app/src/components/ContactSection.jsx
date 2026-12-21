import { useState } from "react";
import { LuMail, LuPhone, LuSend } from "react-icons/lu";

import { Reveal } from "./index";
import { CONTACT_INFO } from "../constant/contact-info";
import { SOCIALS } from "../constant/socials";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export default function ContactSection() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // "sent" | "error"

  const github = SOCIALS.find((s) => s.label === "Github");
  const linkedin = SOCIALS.find((s) => s.label === "LinkedIn");

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Name is required.";
    if (!values.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "Enter a valid email address.";
    if (!values.message.trim()) next.message = "Message is required.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(
      `Portfolio message from ${values.name}`
    );
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name}\n${values.email}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setErrors({});
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="mt-28 scroll-mt-24 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
            I&apos;m currently looking for an internship opportunity where I can
            contribute to a development team, apply my technical skills, and
            learn from experienced developers.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <Reveal delay={0.05} className="md:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-[var(--text)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className={`${inputClasses} ${
                    errors.name ? "border-red-500" : ""
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="m-0 text-xs text-red-500"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-[var(--text)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`${inputClasses} ${
                    errors.email ? "border-red-500" : ""
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="m-0 text-xs text-red-500"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-sm font-medium text-[var(--text)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message…"
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${inputClasses} resize-y ${
                  errors.message ? "border-red-500" : ""
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="m-0 text-xs text-red-500"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Send message
                <LuSend size={15} aria-hidden="true" />
              </button>

              {status === "sent" && (
                <p
                  role="status"
                  className="m-0 text-sm text-emerald-500"
                >
                  Your email app should open — hit send and I&apos;ll get back
                  to you. Thanks!
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="m-0 text-sm text-red-500">
                  Please fix the highlighted fields and try again.
                </p>
              )}
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-5">
          <div className="flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                <LuMail size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block truncate text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                <LuPhone size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                  Phone
                </p>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  className="block truncate text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="h-px bg-[var(--border)]" aria-hidden="true" />

            <div className="flex flex-col gap-3">
              <p className="m-0 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                Find me online
              </p>
              <div className="flex flex-wrap gap-3">
                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <github.Icon size={16} aria-hidden="true" />
                    {github.label}
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  >
                    <linkedin.Icon size={16} aria-hidden="true" />
                    {linkedin.label}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
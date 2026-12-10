"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { SPONSORSHIP_FORM_URL } from "@/lib/mercy-config";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "company" | "email" | "phone" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SponsorshipForm() {
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
    website: "", // honeypot, must stay empty
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const set = (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!values.company.trim()) next.company = "Please enter your company or brand.";
    if (!values.email.trim()) next.email = "Please enter your work email.";
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    else if (values.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";
    if (!values.message.trim()) next.message = "Please tell us about your partnership interest.";
    return next;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    // Honeypot: a person never sees this field, so a filled value means a bot.
    if (values.website.trim()) {
      setStatus("success");
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch(SPONSORSHIP_FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
          _subject: `Sponsorship inquiry from ${values.company.trim()}`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues({ name: "", company: "", email: "", phone: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "We could not send your inquiry. Please try again, or email julie@juliemorganbooks.com."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[var(--m-gold)]/50 bg-[var(--m-surface)] p-8 text-center"
      >
        <h3 className="mb-3 text-2xl text-[var(--m-gold)]">Inquiry received</h3>
        <p className="text-[var(--m-muted)] leading-relaxed">
          Thank you. The JMO Communications campaign team will review your message and reply by
          email.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border bg-[var(--m-bg)] px-4 py-3 text-[var(--m-text)] placeholder:text-[var(--m-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--m-gold)]/60 transition";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-white/10 bg-[var(--m-surface)] p-6 md:p-8"
    >
      <div>
        <label htmlFor="sp-name" className="mb-2 block text-sm font-semibold text-[var(--m-text)]">
          Full Name <span className="text-[var(--m-gold)]">*</span>
        </label>
        <input
          id="sp-name"
          autoComplete="name"
          value={values.name}
          onChange={set("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "sp-name-err" : undefined}
          className={`${field} ${errors.name ? "border-red-400" : "border-white/10"}`}
        />
        {errors.name && (
          <p id="sp-name-err" className="mt-1 text-xs text-red-300">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="sp-company" className="mb-2 block text-sm font-semibold text-[var(--m-text)]">
          Company / Brand Name <span className="text-[var(--m-gold)]">*</span>
        </label>
        <input
          id="sp-company"
          autoComplete="organization"
          value={values.company}
          onChange={set("company")}
          aria-invalid={!!errors.company}
          aria-describedby={errors.company ? "sp-company-err" : undefined}
          className={`${field} ${errors.company ? "border-red-400" : "border-white/10"}`}
        />
        {errors.company && (
          <p id="sp-company-err" className="mt-1 text-xs text-red-300">
            {errors.company}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sp-email" className="mb-2 block text-sm font-semibold text-[var(--m-text)]">
            Work Email <span className="text-[var(--m-gold)]">*</span>
          </label>
          <input
            id="sp-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "sp-email-err" : undefined}
            className={`${field} ${errors.email ? "border-red-400" : "border-white/10"}`}
          />
          {errors.email && (
            <p id="sp-email-err" className="mt-1 text-xs text-red-300">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="sp-phone" className="mb-2 block text-sm font-semibold text-[var(--m-text)]">
            Phone Number <span className="text-[var(--m-gold)]">*</span>
          </label>
          <input
            id="sp-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "sp-phone-err" : undefined}
            className={`${field} ${errors.phone ? "border-red-400" : "border-white/10"}`}
          />
          {errors.phone && (
            <p id="sp-phone-err" className="mt-1 text-xs text-red-300">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="sp-message" className="mb-2 block text-sm font-semibold text-[var(--m-text)]">
          Partnership Interest / Message <span className="text-[var(--m-gold)]">*</span>
        </label>
        <textarea
          id="sp-message"
          rows={4}
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "sp-message-err" : undefined}
          className={`${field} ${errors.message ? "border-red-400" : "border-white/10"} resize-y`}
        />
        {errors.message && (
          <p id="sp-message-err" className="mt-1 text-xs text-red-300">
            {errors.message}
          </p>
        )}
      </div>

      {/* honeypot: hidden from people, bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="sp-website">Website</label>
        <input
          id="sp-website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set("website")}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mercy-btn w-full disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending
          </>
        ) : (
          "Submit Sponsorship Inquiry"
        )}
      </button>
    </form>
  );
}

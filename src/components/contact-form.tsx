"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const BLANK: FormData = {
  name: "", email: "", phone: "",
  subject: "General", message: "",
};

const SUBJECTS = [
  "General",
  "Booking",
  "Order",
  "Gemstone recommendation",
  "Kundli reading",
  "Other",
];

const INPUT_CLS =
  "w-full rounded-input border border-line bg-cream px-3 py-2.5 font-body text-[16px] text-ink focus:border-amber focus:outline-none transition-colors";
const LABEL_CLS =
  "font-display text-[11px] uppercase tracking-[0.14em] text-muted block mb-1.5";

function validate(form: FormData): FormErrors {
  const err: FormErrors = {};
  if (!form.name.trim())
    err.name = "Name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    err.email = "Enter a valid email address";
  if (!form.message.trim())
    err.message = "Message is required";
  return err;
}

export function ContactForm() {
  const [form,    setForm]    = useState<FormData>(BLANK);
  const [errors,  setErrors]  = useState<FormErrors>({});
  const [sent,    setSent]    = useState(false);

  function set(key: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
    };
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
  }

  function reset() {
    setForm(BLANK);
    setErrors({});
    setSent(false);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center py-14 text-center">
        {/* Seal */}
        <div
          className="mb-6 flex h-[80px] w-[80px] items-center justify-center rounded-full"
          style={{
            background:
              "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
          }}
        >
          <svg viewBox="0 0 36 36" width="38" height="38" fill="none">
            <path
              d="M7 18 L14 25 L29 10"
              stroke="#fff7ec"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3
          className="font-display font-semibold text-ink mb-3"
          style={{ fontSize: "24px" }}
        >
          Message sent
        </h3>
        <p
          className="font-body text-muted mb-8"
          style={{ fontSize: "17px", lineHeight: 1.6, maxWidth: "360px" }}
        >
          We&apos;ll get back to you within one working day.
        </p>
        <button
          type="button"
          onClick={reset}
          className="font-display text-[12px] uppercase tracking-[0.14em] transition-colors hover:text-ink"
          style={{ color: "#b4690e", background: "none", border: "none", cursor: "pointer" }}
        >
          Send another message →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="ct-name" className={LABEL_CLS}>Full Name</label>
        <input
          id="ct-name"
          type="text"
          value={form.name}
          onChange={set("name")}
          placeholder="Your name"
          className={INPUT_CLS}
          style={errors.name ? { borderColor: "#c0263a" } : {}}
        />
        {errors.name && (
          <p className="font-body text-[12px] mt-1" style={{ color: "#c0263a" }}>
            {errors.name}
          </p>
        )}
      </div>

      {/* Email + Phone */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-email" className={LABEL_CLS}>Email</label>
          <input
            id="ct-email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@example.com"
            className={INPUT_CLS}
            style={errors.email ? { borderColor: "#c0263a" } : {}}
          />
          {errors.email && (
            <p className="font-body text-[12px] mt-1" style={{ color: "#c0263a" }}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ct-phone" className={LABEL_CLS}>
            Phone{" "}
            <span className="normal-case tracking-normal" style={{ opacity: 0.6 }}>
              (optional)
            </span>
          </label>
          <input
            id="ct-phone"
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+91 98765 43210"
            className={INPUT_CLS}
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="ct-subject" className={LABEL_CLS}>Subject</label>
        <select
          id="ct-subject"
          value={form.subject}
          onChange={set("subject")}
          className={INPUT_CLS}
          style={{ cursor: "pointer" }}
        >
          {SUBJECTS.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="ct-message" className={LABEL_CLS}>Message</label>
        <textarea
          id="ct-message"
          value={form.message}
          onChange={set("message")}
          placeholder="How can we help you?"
          rows={5}
          className={INPUT_CLS}
          style={{
            resize: "vertical",
            minHeight: "120px",
            ...(errors.message ? { borderColor: "#c0263a" } : {}),
          }}
        />
        {errors.message && (
          <p className="font-body text-[12px] mt-1" style={{ color: "#c0263a" }}>
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-solid self-start">
        Send message →
      </button>
    </form>
  );
}

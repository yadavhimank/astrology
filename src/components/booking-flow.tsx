"use client";

import { useState, useEffect } from "react";
import { Stepper } from "./stepper";
import { CITIES } from "@/lib/data";
import { inr } from "@/lib/helpers";
import type { Service } from "@/lib/types";

// ─── Constants ───────────────────────────────────────────────────────────────

const STEP_LABELS = ["Date & Time", "Your Details", "Confirmed"];

const TIME_SLOTS = [
  "09:30", "10:30", "11:30", "12:30",
  "15:00", "16:00", "17:00", "18:00",
];

const MEETING_MODES: { label: string; desc: string }[] = [
  { label: "Video call",  desc: "Google Meet or Zoom — link sent on confirmation." },
  { label: "Phone call",  desc: "We'll call you on the number you provide." },
  { label: "In person",   desc: "Varanasi office — address sent on confirmation." },
];

// ─── Date generation ─────────────────────────────────────────────────────────

interface DateCell {
  date: Date;
  dayName: string;
  dayNum: number;
  month: string;
  index: number;
}

function generateDates(): DateCell[] {
  const cells: DateCell[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  cursor.setHours(0, 0, 0, 0);
  while (cells.length < 14) {
    if (cursor.getDay() !== 0) {
      cells.push({
        date: new Date(cursor),
        dayName: cursor.toLocaleDateString("en-IN", { weekday: "short" }),
        dayNum: cursor.getDate(),
        month: cursor.toLocaleDateString("en-IN", { month: "short" }),
        index: cells.length,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return cells;
}

function isBooked(dayIndex: number, slotIndex: number): boolean {
  return ((dayIndex * 7 + slotIndex) % 5) === 0;
}

// ─── Form state ───────────────────────────────────────────────────────────────

interface FormData {
  name: string; phone: string; email: string;
  dob: string;  tob: string;   city: string;
  mode: string; concern: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const BLANK: FormData = {
  name: "", phone: "", email: "",
  dob: "",  tob: "",   city: "",
  mode: "Video call", concern: "",
};

// ─── Shared field styles ─────────────────────────────────────────────────────

const INPUT_BASE: React.CSSProperties = {
  width: "100%",
  background: "#fffdf8",
  border: "1.5px solid #e0c39a",
  borderRadius: "6px",
  fontFamily: "var(--font-body), serif",
  fontSize: "18px",
  color: "#4a1a08",
  padding: "10px 14px",
  outline: "none",
  boxSizing: "border-box",
};

const INPUT_ERROR: React.CSSProperties = {
  borderColor: "#c0392b",
  boxShadow: "0 0 0 3px rgba(192,57,43,0.12)",
};

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block font-display text-[11px] uppercase tracking-[0.14em] text-muted mb-1.5"
    >
      {children}
    </label>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="field-error mt-1">{msg}</p>;
}

// ─── Radio card ───────────────────────────────────────────────────────────────

function RadioCard({
  label, desc, selected, onSelect,
}: { label: string; desc: string; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex w-full items-center gap-4 rounded-card text-left transition-all duration-150"
      style={{
        padding: "16px 18px",
        border: selected ? "1.5px solid #b4690e" : "1.5px solid #e0c39a",
        background: selected
          ? "linear-gradient(135deg, #fdf2e1 0%, #fbe8c9 100%)"
          : "#fffdf8",
        cursor: "pointer",
      }}
      aria-pressed={selected}
    >
      {/* Dot indicator */}
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
        style={{
          border: selected ? "2px solid #b4690e" : "2px solid #e0c39a",
        }}
        aria-hidden="true"
      >
        {selected && (
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: "#b4690e" }}
          />
        )}
      </span>

      <span>
        <span
          className="block font-display font-semibold text-ink"
          style={{ fontSize: "16px" }}
        >
          {label}
        </span>
        <span className="block font-body text-muted" style={{ fontSize: "15px" }}>
          {desc}
        </span>
      </span>
    </button>
  );
}

// ─── Summary sidebar ──────────────────────────────────────────────────────────

function SidebarSummary({
  svc, selectedDate, selectedSlot, mode, step,
}: {
  svc: Service;
  selectedDate: DateCell | null;
  selectedSlot: string | null;
  mode: string;
  step: number;
}) {
  const rows: { label: string; value: string }[] = [
    { label: "Service",  value: svc.name },
    { label: "Duration", value: svc.duration },
    ...(selectedDate
      ? [{ label: "Date", value: `${selectedDate.dayName} ${selectedDate.dayNum} ${selectedDate.month}` }]
      : []),
    ...(selectedSlot ? [{ label: "Time", value: `${selectedSlot} IST` }] : []),
    ...(step >= 2 && mode ? [{ label: "Mode", value: mode }] : []),
    { label: "Total", value: inr(svc.price) },
  ];

  return (
    <div
      className="rounded-panel border border-line bg-card"
      style={{ padding: "28px 24px", position: "sticky", top: "88px" }}
    >
      <p
        className="font-display text-[11px] uppercase tracking-[0.18em] mb-5"
        style={{ color: "#b4690e" }}
      >
        Booking Summary
      </p>
      <dl className="space-y-3">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="font-body text-muted" style={{ fontSize: "15px" }}>
              {label}
            </dt>
            <dd
              className="font-display text-ink text-right"
              style={{
                fontSize: "15px",
                fontWeight: label === "Total" ? 700 : 500,
                color: label === "Total" ? "#b4690e" : undefined,
              }}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {svc.tag && (
        <div className="mt-5 pt-4 border-t border-line">
          <span
            className="inline-block rounded-pill px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em]"
            style={{ background: "#3a1306", color: "#ffc881" }}
          >
            {svc.tag}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────

function Step1({
  dates, selectedDate, setSelectedDate, selectedSlot, setSelectedSlot, onNext,
}: {
  dates: DateCell[];
  selectedDate: DateCell | null;
  setSelectedDate: (d: DateCell) => void;
  selectedSlot: string | null;
  setSelectedSlot: (s: string) => void;
  onNext: () => void;
}) {
  const canContinue = selectedDate !== null && selectedSlot !== null;

  return (
    <div>
      <h3
        className="font-display font-semibold text-ink mb-1"
        style={{ fontSize: "22px" }}
      >
        Choose a date
      </h3>
      <p className="font-body text-muted mb-7" style={{ fontSize: "17px" }}>
        Acharya Prakash Vedic reads Monday–Saturday. Pick a day in the next two weeks.
      </p>

      {/* Date grid */}
      {dates.length === 0 ? (
        <div className="h-20 flex items-center justify-center text-muted font-body">
          Loading…
        </div>
      ) : (
        <div className="grid gap-2 mb-8 grid-cols-3 sm:grid-cols-4 lg:grid-cols-7">
          {dates.map((cell) => {
            const active = selectedDate?.index === cell.index;
            return (
              <button
                key={cell.index}
                type="button"
                onClick={() => { setSelectedDate(cell); setSelectedSlot(null as unknown as string); }}
                className="rounded-card border text-center transition-all duration-150"
                style={{
                  padding: "10px 6px",
                  minHeight: "44px",
                  border: active ? "1.5px solid #b4690e" : "1.5px solid #ecd9bf",
                  background: active
                    ? "linear-gradient(135deg, #fdf2e1 0%, #fbe8c9 100%)"
                    : "#fffaf2",
                  cursor: "pointer",
                }}
                aria-pressed={active}
              >
                <span
                  className="block font-display text-[10px] uppercase tracking-wider"
                  style={{ color: active ? "#b4690e" : "#8b5e3c" }}
                >
                  {cell.dayName}
                </span>
                <span
                  className="block font-display font-bold mt-0.5"
                  style={{ fontSize: "18px", color: active ? "#b4690e" : "#4a1a08" }}
                >
                  {cell.dayNum}
                </span>
                <span
                  className="block font-body text-[11px]"
                  style={{ color: "#a87d59" }}
                >
                  {cell.month}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Time slots */}
      {selectedDate && (
        <>
          <h4
            className="font-display font-semibold text-ink mb-4"
            style={{ fontSize: "16px", letterSpacing: "0.02em" }}
          >
            Available times
          </h4>
          <div className="grid gap-2 mb-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {TIME_SLOTS.map((slot, si) => {
              const booked = isBooked(selectedDate.index, si);
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={booked}
                  onClick={() => setSelectedSlot(slot)}
                  className="rounded-card border font-display text-[13px] transition-all duration-150"
                  style={{
                    padding: "10px 0",
                    minHeight: "44px",
                    border: active
                      ? "1.5px solid #b4690e"
                      : booked
                      ? "1.5px solid #ecd9bf"
                      : "1.5px solid #ecd9bf",
                    background: active
                      ? "linear-gradient(135deg, #fdf2e1 0%, #fbe8c9 100%)"
                      : booked
                      ? "#f7f0e6"
                      : "#fffaf2",
                    color: active ? "#b4690e" : booked ? "#c4a882" : "#4a1a08",
                    cursor: booked ? "not-allowed" : "pointer",
                    textDecoration: booked ? "line-through" : "none",
                  }}
                  aria-pressed={active}
                  aria-disabled={booked}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </>
      )}

      <button
        type="button"
        onClick={onNext}
        disabled={!canContinue}
        className="btn btn-solid"
        style={{ opacity: canContinue ? 1 : 0.45, cursor: canContinue ? "pointer" : "not-allowed" }}
      >
        Continue →
      </button>
    </div>
  );
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────

function Step2({
  form, setForm, errors, onBack, onSubmit,
}: {
  form: FormData;
  setForm: (f: FormData) => void;
  errors: FormErrors;
  onBack: () => void;
  onSubmit: () => void;
}) {
  function set(key: keyof FormData, value: string) {
    setForm({ ...form, [key]: value });
  }

  return (
    <div>
      <h3
        className="font-display font-semibold text-ink mb-1"
        style={{ fontSize: "22px" }}
      >
        Your details
      </h3>
      <p className="font-body text-muted mb-7" style={{ fontSize: "17px" }}>
        So we can prepare your chart and send the meeting link.
      </p>

      <form
        onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
        className="space-y-5"
        noValidate
      >
        {/* Name + Phone */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <div>
            <Label htmlFor="bf-name">Full Name</Label>
            <input
              id="bf-name"
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Your full name"
              style={{ ...INPUT_BASE, ...(errors.name ? INPUT_ERROR : {}) }}
              className={errors.name ? "error" : ""}
            />
            <FieldError msg={errors.name} />
          </div>
          <div>
            <Label htmlFor="bf-phone">Phone</Label>
            <input
              id="bf-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+91 98765 43210"
              style={{ ...INPUT_BASE, ...(errors.phone ? INPUT_ERROR : {}) }}
            />
            <FieldError msg={errors.phone} />
          </div>
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="bf-email">Email</Label>
          <input
            id="bf-email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@example.com"
            style={{ ...INPUT_BASE, ...(errors.email ? INPUT_ERROR : {}) }}
          />
          <FieldError msg={errors.email} />
        </div>

        {/* DOB + TOB */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <div>
            <Label htmlFor="bf-dob">Date of Birth</Label>
            <input
              id="bf-dob"
              type="date"
              value={form.dob}
              onChange={(e) => set("dob", e.target.value)}
              style={{ ...INPUT_BASE, ...(errors.dob ? INPUT_ERROR : {}) }}
            />
            <FieldError msg={errors.dob} />
          </div>
          <div>
            <Label htmlFor="bf-tob">Time of Birth</Label>
            <input
              id="bf-tob"
              type="time"
              value={form.tob}
              onChange={(e) => set("tob", e.target.value)}
              style={{ ...INPUT_BASE, ...(errors.tob ? INPUT_ERROR : {}) }}
            />
            <FieldError msg={errors.tob} />
          </div>
        </div>

        {/* City */}
        <div>
          <Label htmlFor="bf-city">City of Birth</Label>
          <select
            id="bf-city"
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
            style={{ ...INPUT_BASE, ...(errors.city ? INPUT_ERROR : {}) }}
          >
            <option value="">Select city…</option>
            {CITIES.map((c) => (
              <option key={c.label} value={c.label}>{c.label}</option>
            ))}
          </select>
          <FieldError msg={errors.city} />
        </div>

        {/* Meeting mode */}
        <div>
          <Label htmlFor="bf-mode">Meeting mode</Label>
          <div className="grid gap-2 mt-1 grid-cols-1 sm:grid-cols-3">
            {MEETING_MODES.map(({ label, desc }) => (
              <RadioCard
                key={label}
                label={label}
                desc={desc}
                selected={form.mode === label}
                onSelect={() => set("mode", label)}
              />
            ))}
          </div>
        </div>

        {/* Concern */}
        <div>
          <Label htmlFor="bf-concern">Concern</Label>
          <textarea
            id="bf-concern"
            value={form.concern}
            onChange={(e) => set("concern", e.target.value)}
            placeholder="Briefly describe what you'd like guidance on…"
            rows={4}
            style={{
              ...INPUT_BASE,
              resize: "vertical",
              lineHeight: "1.6",
            }}
          />
        </div>

        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="btn"
          >
            ← Back
          </button>
          <button type="submit" className="btn btn-solid">
            Confirm booking
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────

function Step3({
  svc, selectedDate, selectedSlot, mode, bookingRef,
}: {
  svc: Service;
  selectedDate: DateCell | null;
  selectedSlot: string | null;
  mode: string;
  bookingRef: string;
}) {
  return (
    <div className="text-center py-6">
      {/* Seal */}
      <div
        className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
        style={{
          background: "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
          boxShadow: "0 8px 24px rgba(180,105,14,0.28)",
        }}
      >
        <svg viewBox="0 0 32 32" width="36" height="36" fill="none">
          <path
            d="M6 16l7 7L26 9"
            stroke="#fff7ec"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h3
        className="font-display font-semibold text-ink mb-2"
        style={{ fontSize: "26px" }}
      >
        Your sitting is reserved
      </h3>
      <p className="font-body text-muted mb-8" style={{ fontSize: "17px" }}>
        Acharya Prakash Vedic will write to you with the meeting link and any preparation notes.
      </p>

      {/* Details */}
      <div
        className="mx-auto mb-8 rounded-panel border border-line bg-card text-left p-6 sm:p-8 lg:p-14"
        style={{ maxWidth: "480px" }}
      >
        {[
          { label: "Service",  value: svc.name },
          { label: "Date",     value: selectedDate ? `${selectedDate.dayName} ${selectedDate.dayNum} ${selectedDate.month}` : "—" },
          { label: "Time",     value: selectedSlot ? `${selectedSlot} IST` : "—" },
          { label: "Mode",     value: mode },
          { label: "Duration", value: svc.duration },
          { label: "Booking ref", value: bookingRef },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between py-2 border-b border-line last:border-0">
            <span className="font-body text-muted" style={{ fontSize: "15px" }}>{label}</span>
            <span
              className="font-display text-ink"
              style={{
                fontSize: "15px",
                fontWeight: label === "Booking ref" ? 700 : 500,
                color: label === "Booking ref" ? "#b4690e" : undefined,
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <p className="font-body italic text-muted2" style={{ fontSize: "16px" }}>
        Check your inbox for a confirmation email.
      </p>
    </div>
  );
}

// ─── BookingFlow ──────────────────────────────────────────────────────────────

export function BookingFlow({ svc }: { svc: Service }) {
  const [step, setStep] = useState(0);          // 0=Date, 1=Details, 2=Confirmed
  const [dates, setDates] = useState<DateCell[]>([]);
  const [selectedDate, setSelectedDate] = useState<DateCell | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(BLANK);
  const [errors, setErrors] = useState<FormErrors>({});
  const [bookingRef, setBookingRef] = useState("");

  useEffect(() => { setDates(generateDates()); }, []);

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (form.phone.replace(/\D/g, "").length < 7)
      errs.phone = "Enter a valid phone number (min 7 digits).";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.dob)  errs.dob  = "Date of birth is required.";
    if (!form.tob)  errs.tob  = "Time of birth is required.";
    if (!form.city) errs.city = "Please select a city.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleConfirm() {
    if (!validate()) return;
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const ref = "DD-" + Array.from(
      { length: 5 },
      () => chars[Math.floor(Math.random() * chars.length)]
    ).join("");
    setBookingRef(ref);
    setStep(2);
  }

  return (
    <div>
      {/* Stepper */}
      <div className="mb-10">
        <Stepper steps={STEP_LABELS} current={step} />
      </div>

      {/* Two-column layout */}
      <div
        className="grid gap-8 items-start grid-cols-1 lg:grid-cols-[1.4fr_0.9fr]"
      >
        {/* Main content */}
        <div>
          {step === 0 && (
            <Step1
              dates={dates}
              selectedDate={selectedDate}
              setSelectedDate={(d) => { setSelectedDate(d); setSelectedSlot(null); }}
              selectedSlot={selectedSlot}
              setSelectedSlot={setSelectedSlot}
              onNext={() => setStep(1)}
            />
          )}
          {step === 1 && (
            <Step2
              form={form}
              setForm={setForm}
              errors={errors}
              onBack={() => setStep(0)}
              onSubmit={handleConfirm}
            />
          )}
          {step === 2 && (
            <Step3
              svc={svc}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              mode={form.mode}
              bookingRef={bookingRef}
            />
          )}
        </div>

        {/* Sidebar */}
        <SidebarSummary
          svc={svc}
          selectedDate={selectedDate}
          selectedSlot={selectedSlot}
          mode={form.mode}
          step={step}
        />
      </div>
    </div>
  );
}

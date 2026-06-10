"use client";

import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

function AccordionRow({ question, answer }: AccordionItem) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-line last:border-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <span
          className="font-display font-semibold text-ink"
          style={{ fontSize: "17px", letterSpacing: "0.01em" }}
        >
          {question}
        </span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200"
          style={{
            background: open
              ? "linear-gradient(160deg, #ffc881 6%, #b4690e 95%)"
              : "transparent",
            border: "1.5px solid #b4690e",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            color: open ? "#fff7ec" : "#b4690e",
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 14 14" width="12" height="12" fill="currentColor">
            <rect x="6" y="1" width="2" height="12" rx="1" />
            <rect x="1" y="6" width="12" height="2" rx="1" />
          </svg>
        </span>
      </button>

      <div
        style={{
          overflow: "hidden",
          maxHeight: open ? "600px" : "0",
          transition: "max-height 0.28s ease, opacity 0.22s ease",
          opacity: open ? 1 : 0,
        }}
      >
        <p
          className="font-body text-muted pb-5"
          style={{ fontSize: "17px", lineHeight: 1.7 }}
        >
          {answer}
        </p>
      </div>
    </div>
  );
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="rounded-panel border border-line bg-card" style={{ padding: "0 32px" }}>
      {items.map((item) => (
        <AccordionRow key={item.question} {...item} />
      ))}
    </div>
  );
}

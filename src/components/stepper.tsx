interface StepperProps {
  steps: string[];
  current: number; // 0-indexed
}

export function Stepper({ steps, current }: StepperProps) {
  const progress = steps.length > 1 ? current / (steps.length - 1) : 0;

  return (
    <div
      className="mx-auto w-full"
      style={{ maxWidth: "520px" }}
      aria-label="Progress"
    >
      {/* Track + circles */}
      <div className="relative">

        {/* ── Track line (absolute, inset by circle radius) ── */}
        <div
          style={{
            position: "absolute",
            top: "21px",         // half of 42px circle height
            left: "21px",        // half of circle width — starts at centre of first circle
            right: "21px",       // ends at centre of last circle
            height: "2px",
            background: "#e4d5be",
            borderRadius: "2px",
            zIndex: 0,
          }}
        >
          {/* Fill — grows left-to-right as steps complete */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${progress * 100}%`,
              background: "linear-gradient(to right, #ffc881, #b4690e)",
              borderRadius: "2px",
              transition: "width 0.35s ease",
            }}
          />
        </div>

        {/* ── Circles row — justify-between puts them at equal positions ── */}
        <div
          className="relative flex justify-between"
          style={{ zIndex: 1 }}
        >
          {steps.map((label, i) => {
            const done   = i < current;
            const active = i === current;

            return (
              <div
                key={label}
                className="flex flex-col items-center"
                style={{ gap: "10px" }}
              >
                {/* Circle */}
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: "700",
                    fontSize: "15px",
                    flexShrink: 0,
                    transition: "background 0.25s, border-color 0.25s, box-shadow 0.25s",
                    ...(done
                      ? {
                          background: "#b4690e",
                          border: "2px solid #b4690e",
                          color: "#fff7ec",
                          boxShadow: "0 0 0 4px rgba(180,105,14,0.12)",
                        }
                      : active
                      ? {
                          background:
                            "linear-gradient(160deg, #ffc881 6%, #b4690e 50%, #ffc881 95%)",
                          border: "2px solid #b4690e",
                          color: "#3a1306",
                          boxShadow: "0 0 0 5px rgba(180,105,14,0.15)",
                        }
                      : {
                          background: "#fffaf2",
                          border: "2px solid #e4d5be",
                          color: "#b0916e",
                        }),
                  }}
                  aria-current={active ? "step" : undefined}
                >
                  {done ? (
                    <svg
                      viewBox="0 0 16 16"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2.5 8L6.5 12L13.5 4" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>

                {/* Label */}
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: done || active ? "#b4690e" : "#b0916e",
                    whiteSpace: "nowrap",
                    fontWeight: done || active ? 600 : 400,
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

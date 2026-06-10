interface StepperProps {
  steps: string[];
  current: number; // 0-indexed
}

export function Stepper({ steps, current }: StepperProps) {
  return (
    <div
      className="mx-auto flex w-full items-center"
      style={{ maxWidth: "760px" }}
      aria-label="Progress"
    >
      {steps.map((label, i) => {
        const done   = i < current;
        const active = i === current;

        return (
          <div key={label} className="flex flex-1 items-center">
            {/* Connector bar before each step except the first */}
            {i > 0 && (
              <div
                className="flex-1"
                style={{
                  height: "2px",
                  background: done || active ? "#b4690e" : "#e0c39a",
                  transition: "background 0.2s",
                }}
              />
            )}

            {/* Step circle + label */}
            <div className="flex flex-col items-center gap-2">
              <div
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full font-display font-bold transition-all duration-200"
                style={
                  done
                    ? {
                        backgroundColor: "#b4690e",
                        border: "2px solid #b4690e",
                        color: "#fff7ec",
                      }
                    : active
                    ? {
                        background:
                          "linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%)",
                        border: "2px solid #b4690e",
                        color: "#3a1306",
                        fontSize: "16px",
                      }
                    : {
                        backgroundColor: "transparent",
                        border: "2px solid #e0c39a",
                        color: "#8b5e3c",
                        fontSize: "16px",
                      }
                }
                aria-current={active ? "step" : undefined}
              >
                {done ? (
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                    <path d="M13.5 3.5L6.5 12 2.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                ) : (
                  <span style={{ fontSize: "15px" }}>{i + 1}</span>
                )}
              </div>

              <span
                className="hidden font-display text-[11px] uppercase tracking-[0.1em] sm:block"
                style={{ color: active ? "#b4690e" : done ? "#b4690e" : "#8b5e3c" }}
              >
                {label}
              </span>
            </div>

            {/* Connector bar after the last step fills to edge */}
            {i === steps.length - 1 && <div className="flex-1" />}
          </div>
        );
      })}
    </div>
  );
}

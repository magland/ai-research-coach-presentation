import { useState } from "react";
import "./AgentLoopDemo.css";

interface Step {
  role: "goal" | "think" | "tool" | "observe" | "coach";
  label: string;
  text: string;
}

const SCRIPT: Step[] = [
  {
    role: "goal",
    label: "Researcher",
    text: "I have spike-sorted recordings from 40 sessions. Help me check whether unit yield is dropping over time.",
  },
  {
    role: "think",
    label: "Reason",
    text: "This needs the per-session unit counts. I'll scan the output directory, then fit a trend before drawing conclusions.",
  },
  {
    role: "tool",
    label: "Tool · list_sessions()",
    text: "→ found 40 sessions (2026-01-04 … 2026-05-21), each with a metrics.json",
  },
  {
    role: "tool",
    label: "Tool · load_metrics()",
    text: "→ unit counts: 212, 205, 198, … , 154, 149 (mean 181, σ 19)",
  },
  {
    role: "observe",
    label: "Observe",
    text: "Yield falls ~1.4 units/session. But sessions 18–22 look like outliers — different probe.",
  },
  {
    role: "coach",
    label: "Coach",
    text: "There is a real downward trend (p < 0.01), but a probe change at session 18 confounds it. Want me to split the analysis by probe before we conclude drift?",
  },
];

const ROLE_META: Record<Step["role"], { icon: string; color: string }> = {
  goal: { icon: "🎯", color: "var(--accent2)" },
  think: { icon: "💭", color: "var(--accent3)" },
  tool: { icon: "🔧", color: "var(--accent)" },
  observe: { icon: "👁", color: "var(--good)" },
  coach: { icon: "🧭", color: "var(--accent-soft)" },
};

export default function AgentLoopDemo() {
  const [shown, setShown] = useState(1);
  const done = shown >= SCRIPT.length;

  return (
    <div className="ald">
      <div className="ald-transcript">
        {SCRIPT.slice(0, shown).map((s, i) => {
          const m = ROLE_META[s.role];
          return (
            <div className={`ald-msg ald-${s.role}`} key={i}>
              <div className="ald-gutter" style={{ color: m.color }}>
                <span className="ald-ic">{m.icon}</span>
              </div>
              <div className="ald-body">
                <div className="ald-label" style={{ color: m.color }}>
                  {s.label}
                </div>
                <div className="ald-text">{s.text}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="ald-controls">
        <button
          className="ald-btn"
          onClick={() => setShown((n) => Math.min(SCRIPT.length, n + 1))}
          disabled={done}
        >
          {done ? "Loop complete ✓" : "Step the loop ▸"}
        </button>
        <button className="ald-btn ghost" onClick={() => setShown(1)}>
          Reset
        </button>
        <span className="ald-count">
          {shown} / {SCRIPT.length} steps
        </span>
      </div>
    </div>
  );
}

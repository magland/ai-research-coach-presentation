import "./MultiAgent.css";

/* hub-and-spoke: a main agent delegating to three specialist agents.
   Positions are in % of the container so the SVG links and the HTML
   cards stay aligned at any size. */

interface Anchor {
  x: number;
  y: number;
}

const MAIN: Anchor = { x: 50, y: 52 };
const ADVISOR: Anchor = { x: 50, y: 13 };
const RESEARCH: Anchor = { x: 15, y: 84 };
const CONSOLIDATE: Anchor = { x: 85, y: 84 };

const SPOKES: { to: Anchor; label: string }[] = [
  { to: ADVISOR, label: "advises" },
  { to: RESEARCH, label: "delegates" },
  { to: CONSOLIDATE, label: "reports back" },
];

function mid(a: Anchor, b: Anchor): Anchor {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export default function MultiAgent() {
  return (
    <div className="ma">
      {/* connectors behind the cards */}
      <svg className="ma-links" viewBox="0 0 100 100" preserveAspectRatio="none">
        {SPOKES.map((s, i) => (
          <line
            key={i}
            x1={MAIN.x}
            y1={MAIN.y}
            x2={s.to.x}
            y2={s.to.y}
            className="ma-link"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* relationship labels at the midpoints */}
      {SPOKES.map((s, i) => {
        const m = mid(MAIN, s.to);
        return (
          <span key={i} className="ma-edge-label" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
            {s.label}
          </span>
        );
      })}

      {/* the agents */}
      <Node anchor={MAIN} main icon="🧭" title="Main agent" role="Holds the goal, delegates work, decides what to do next" />
      <Node anchor={ADVISOR} icon="🧠" title="Advisor agent" role="Reviews the plan, flags risks, suggests alternatives" />
      <Node anchor={RESEARCH} icon="🔎" title="Research agent" role="Searches the literature and data, gathers evidence" />
      <Node anchor={CONSOLIDATE} icon="🗂️" title="Consolidation agent" role="Merges scattered results into one clean summary" />
    </div>
  );
}

function Node({
  anchor,
  icon,
  title,
  role,
  main = false,
}: {
  anchor: Anchor;
  icon: string;
  title: string;
  role: string;
  main?: boolean;
}) {
  return (
    <div
      className={`ma-node ${main ? "is-main" : ""}`}
      style={{ left: `${anchor.x}%`, top: `${anchor.y}%` }}
    >
      <div className="ma-icon">{icon}</div>
      <div className="ma-title">{title}</div>
      <div className="ma-role">{role}</div>
    </div>
  );
}

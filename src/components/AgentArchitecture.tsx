import { useState } from "react";
import "./AgentArchitecture.css";

/* ---- layout ------------------------------------------------------------- */
type NodeId = "user" | "ui" | "server" | "llm" | "instr" | "tools";

interface NodeDef {
  x: number;
  y: number;
  w: number;
  h: number;
  icon: string;
  lines: string[];
}

const NODES: Record<NodeId, NodeDef> = {
  user: { x: 20, y: 170, w: 120, h: 80, icon: "🧑", lines: ["User"] },
  ui: { x: 185, y: 170, w: 130, h: 80, icon: "🖥️", lines: ["User", "interface"] },
  server: { x: 390, y: 150, w: 300, h: 130, icon: "⚙️", lines: ["Backend", "server"] },
  llm: { x: 760, y: 170, w: 180, h: 80, icon: "🧠", lines: ["LLM"] },
  instr: { x: 380, y: 350, w: 170, h: 78, icon: "📋", lines: ["Instructions", "(system prompt)"] },
  tools: { x: 580, y: 350, w: 170, h: 78, icon: "🔧", lines: ["Tools"] },
};

/* anchor points on node edges */
const P = {
  userR: [140, 210],
  uiL: [185, 210],
  uiR: [315, 210],
  serverL: [390, 210],
  serverR: [690, 210],
  serverBL: [470, 280],
  serverBR: [610, 280],
  llmL: [760, 210],
  instrT: [465, 350],
  toolsT: [665, 350],
} as const;

type Pt = readonly [number, number];

interface EdgeDef {
  id: string;
  a: Pt;
  b: Pt;
}

const EDGES: Record<string, EdgeDef> = {
  user_ui: { id: "user_ui", a: P.userR, b: P.uiL },
  ui_server: { id: "ui_server", a: P.uiR, b: P.serverL },
  server_llm: { id: "server_llm", a: P.serverR, b: P.llmL },
  server_instr: { id: "server_instr", a: P.serverBL, b: P.instrT },
  server_tools: { id: "server_tools", a: P.serverBR, b: P.toolsT },
};

/* ---- the script --------------------------------------------------------- */
interface Step {
  text: string;
  nodes: NodeId[];
  edges: { id: string; dir: "ab" | "ba" }[];
  payload?: string;
}

const STEPS: Step[] = [
  {
    text: "The five parts of an agent. The backend server is the orchestrator that ties everything together.",
    nodes: ["user", "ui", "server", "llm", "instr", "tools"],
    edges: [],
  },
  {
    text: "1 · The user makes a request, which travels through the interface to the backend server.",
    nodes: ["user", "ui", "server"],
    edges: [
      { id: "user_ui", dir: "ab" },
      { id: "ui_server", dir: "ab" },
    ],
  },
  {
    text: "2 · The server sends the whole conversation history, the system-prompt instructions, and the available tool definitions to the LLM.",
    nodes: ["server", "instr", "tools", "llm"],
    edges: [
      { id: "server_instr", dir: "ba" },
      { id: "server_tools", dir: "ba" },
      { id: "server_llm", dir: "ab" },
    ],
    payload: "history + instructions + tools",
  },
  {
    text: "3 · The LLM replies with a text response and/or one or more tool-call requests.",
    nodes: ["llm", "server"],
    edges: [{ id: "server_llm", dir: "ba" }],
    payload: "text + tool calls",
  },
  {
    text: "4 · The application is responsible for fulfilling the tool calls — running code, querying data, searching.",
    nodes: ["server", "tools"],
    edges: [{ id: "server_tools", dir: "ab" }],
  },
  {
    text: "5 · The tool results are sent back to the LLM — again together with the entire history.",
    nodes: ["server", "tools", "llm"],
    edges: [
      { id: "server_tools", dir: "ba" },
      { id: "server_llm", dir: "ab" },
    ],
    payload: "history + tool results",
  },
  {
    text: "6 · The loop repeats — reason, act, observe — until the LLM returns a final answer, which is shown to the user.",
    nodes: ["llm", "server", "ui", "user"],
    edges: [
      { id: "server_llm", dir: "ba" },
      { id: "ui_server", dir: "ba" },
      { id: "user_ui", dir: "ba" },
    ],
  },
];

/* pull an endpoint back along the segment so the arrowhead clears the node */
function pullback(from: Pt, to: Pt, by: number): Pt {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return [to[0] - (dx / len) * by, to[1] - (dy / len) * by];
}

export default function AgentArchitecture() {
  const [step, setStep] = useState(0);
  const s = STEPS[step];
  const activeNodes = new Set(s.nodes);
  const activeEdges = new Map(s.edges.map((e) => [e.id, e.dir] as const));

  return (
    <div className="aa">
      <svg className="aa-svg" viewBox="0 0 980 450" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker
            id="aa-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* base (inactive) connections */}
        {Object.values(EDGES).map((e) => (
          <line
            key={e.id}
            x1={e.a[0]}
            y1={e.a[1]}
            x2={e.b[0]}
            y2={e.b[1]}
            className="aa-edge-base"
          />
        ))}

        {/* active (highlighted, directional) edges */}
        {[...activeEdges].map(([id, dir]) => {
          const e = EDGES[id];
          const from = dir === "ab" ? e.a : e.b;
          const rawTo = dir === "ab" ? e.b : e.a;
          const to = pullback(from, rawTo, 9);
          return (
            <line
              key={`act-${id}`}
              x1={from[0]}
              y1={from[1]}
              x2={to[0]}
              y2={to[1]}
              className="aa-edge-active aa-flow"
              markerEnd="url(#aa-arrow)"
            />
          );
        })}

        {/* payload callout above the server↔LLM link */}
        {s.payload && (
          <g className="aa-payload">
            <line className="aa-payload-stem" x1="725" y1="138" x2="725" y2="205" />
            <rect x="595" y="104" width="260" height="30" rx="15" />
            <text x="725" y="124" textAnchor="middle">
              {s.payload}
            </text>
          </g>
        )}

        {/* nodes */}
        {(Object.keys(NODES) as NodeId[]).map((id) => {
          const n = NODES[id];
          const active = activeNodes.has(id);
          const cx = n.x + n.w / 2;
          return (
            <g key={id} className={`aa-node ${active ? "is-active" : ""}`}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="14" />
              <text className="aa-ic" x={cx} y={n.y + 30} textAnchor="middle">
                {n.icon}
              </text>
              {n.lines.map((ln, i) => (
                <text
                  key={i}
                  className="aa-lbl"
                  x={cx}
                  y={n.y + 52 + i * 17}
                  textAnchor="middle"
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      <div className="aa-footer">
        <div className="aa-caption">{s.text}</div>
        <div className="aa-controls">
          <button
            className="aa-btn ghost"
            onClick={() => setStep((n) => Math.max(0, n - 1))}
            disabled={step === 0}
          >
            ‹ Back
          </button>
          <div className="aa-dots">
            {STEPS.map((_, i) => (
              <button
                key={i}
                className={`aa-dot ${i === step ? "on" : ""}`}
                onClick={() => setStep(i)}
                aria-label={`Step ${i}`}
              />
            ))}
          </div>
          <button
            className="aa-btn"
            onClick={() => setStep((n) => Math.min(STEPS.length - 1, n + 1))}
            disabled={step === STEPS.length - 1}
          >
            Next ›
          </button>
        </div>
      </div>
    </div>
  );
}

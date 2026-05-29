import type { Slide } from "./types";
import { Eyebrow, Card } from "./components/primitives";
import AgentArchitecture from "./components/AgentArchitecture";
import MultiAgent from "./components/MultiAgent";

export const slides: Slide[] = [
  // 1 — Title
  {
    title: "Origins of the AI Research Coach (ARC) Agents",
    kind: "Title",
    render: () => (
      <div className="slide-inner title-slide">
        <h1 className="slide-title anim">
          Origins of the
          <br />
          AI Research Coach (ARC) Agents
        </h1>
        <div className="title-rule anim" />
        <div className="credits anim">
          <span className="author">Jeremy Magland</span>
          <span>Center for Computational Mathematics, Flatiron Institute</span>
          <span className="with">with Tim Morton and Vera Gluscevic</span>
          <span className="where">Institute for Advanced Study, Princeton · May 29, 2026</span>
        </div>
      </div>
    ),
  },

  // 2 — How an AI agent works
  {
    title: "How an AI agent works",
    kind: "Mechanism",
    render: () => (
      <div className="slide-inner">
        <Eyebrow>The mechanism · click through the steps</Eyebrow>
        <h2 className="slide-title anim" style={{ marginBottom: 14 }}>
          How an AI agent works
        </h2>
        <AgentArchitecture />
      </div>
    ),
  },

  // 3 — Multiple agents working together
  {
    title: "Multiple agents working together",
    kind: "Architecture",
    render: () => (
      <div className="slide-inner">
        <Eyebrow>Scaling up · a team of agents</Eyebrow>
        <h2 className="slide-title anim" style={{ marginBottom: 6 }}>
          Multiple agents working together
        </h2>
        <p className="lead anim" style={{ fontSize: 18, marginBottom: 4 }}>
          For more complex work, a <b>main agent</b> coordinates specialists — each running its
          own loop, each with a narrow job.
        </p>
        <MultiAgent />
      </div>
    ),
  },

  // 4 — ChatGeneral: the precursor
  {
    title: "ChatGeneral — the precursor",
    kind: "Precursor",
    render: () => (
      <div className="slide-inner">
        <Eyebrow>The precursor to ARC</Eyebrow>
        <h2 className="slide-title anim" style={{ marginBottom: 8 }}>
          ChatGeneral
        </h2>
        <p className="lead anim" style={{ marginBottom: 22 }}>
          As a precursor to the AI Research Coach, I built <b>ChatGeneral</b> — a prototyping tool
          for building and testing agents. You give it <b>custom instructions</b> and{" "}
          <b>access to tools</b>, and start experimenting in minutes.
        </p>
        <div className="card-grid c4">
          <Card title="Custom instructions">
            Define the agent's role and behavior with a plain-language system prompt.
          </Card>
          <Card title="Run scripts">
            Let the agent execute code to compute, analyze, and inspect results.
          </Card>
          <Card title="Fetch web content">
            Pull in pages and data from the web as grounding for the conversation.
          </Card>
          <Card title="Rapid prototyping">
            Swap instructions and tools on the fly to try out new agent designs fast.
          </Card>
        </div>
      </div>
    ),
  },

  // 5 — Walkthrough: getting started
  {
    title: "ChatGeneral — getting started",
    kind: "Walkthrough",
    render: () => (
      <div className="slide-inner">
        <div className="shot-caption anim">
          <b>Getting started</b> — choose the agent's instructions
        </div>
        <div className="shot-frame anim">
          <img
            src={`${import.meta.env.BASE_URL}chatgeneral-screenshot-1.png`}
            alt="ChatGeneral welcome screen: choose remote or local instructions"
          />
        </div>
      </div>
    ),
  },

  // 6 — Walkthrough: writing the instructions
  {
    title: "ChatGeneral — writing instructions",
    kind: "Walkthrough",
    render: () => (
      <div className="slide-inner">
        <div className="shot-caption anim">
          <b>Writing the instructions</b> — a plain-language system prompt
        </div>
        <div className="shot-frame anim">
          <img
            src={`${import.meta.env.BASE_URL}chatgeneral-screenshot-2.png`}
            alt="Editing local instructions in ChatGeneral"
          />
        </div>
      </div>
    ),
  },

  // 7 — Walkthrough: the agent in action
  {
    title: "ChatGeneral — in action",
    kind: "Walkthrough",
    render: () => (
      <div className="slide-inner">
        <div className="shot-caption anim">
          <b>In action</b> — chat, run code, fetch URLs, view outputs
        </div>
        <div className="shot-frame anim">
          <img
            src={`${import.meta.env.BASE_URL}chatgeneral-screenshot-3.png`}
            alt="ChatGeneral chat interface with assistant, tools, and outputs panel"
          />
        </div>
      </div>
    ),
  },

  // 8 — ChatGeneral live (embedded)
  {
    title: "ChatGeneral, live",
    kind: "Interactive",
    render: () => (
      <div className="slide-inner">
        <Eyebrow>Live · embedded app</Eyebrow>
        <h2 className="slide-title anim" style={{ marginBottom: 14 }}>
          Try ChatGeneral
        </h2>
        <div className="embed-frame zoom anim">
          <iframe
            title="ChatGeneral"
            src="https://magland.github.io/chatgeneral/"
            allow="clipboard-write"
          />
        </div>
        <div className="embed-caption">
          <span>Running live, embedded in the slide.</span>
          <a href="https://magland.github.io/chatgeneral/" target="_blank" rel="noreferrer">
            magland.github.io/chatgeneral ↗
          </a>
        </div>
      </div>
    ),
  },

  // 9 — Bring your own instructions
  {
    title: "Bring your own instructions",
    kind: "Try it",
    render: () => (
      <div className="slide-inner">
        <Eyebrow>Try it yourself</Eyebrow>
        <h2 className="slide-title anim" style={{ marginBottom: 14 }}>
          Bring your own instructions
        </h2>
        <p className="lead anim" style={{ fontSize: 19, marginBottom: 8 }}>
          Point ChatGeneral at any <b>GitHub markdown file</b> with the{" "}
          <code>?instructions=</code> parameter — that file becomes the agent's instructions.
        </p>
        <a
          className="try-link anim"
          href="https://magland.github.io/chatgeneral/?instructions=https://github.com/magland/guides/blob/main/assistants/assistant1.md"
          target="_blank"
          rel="noreferrer"
        >
          magland.github.io/chatgeneral/
          <span className="tl-param">
            ?instructions=https://github.com/magland/guides/blob/main/assistants/assistant1.md
          </span>
        </a>
        <div className="card-grid c2">
          <Card title="Instructions live in a markdown file">
            Write the agent's role and behavior in plain markdown, version it on GitHub, and share
            it as a simple link.
          </Card>
          <Card title="And they compose">
            Those instructions can <b>refer to other markdown files</b> — so you can build modular,
            reusable guides out of smaller pieces.
          </Card>
        </div>
      </div>
    ),
  },
];

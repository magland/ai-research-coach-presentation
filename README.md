# Origins of the AI Research Coach (ARC) Agents

An interactive slide presentation for the talk **"Origins of the AI Research Coach (ARC) Agents"** —
Institute for Advanced Study, Princeton · May 29, 2026.

Built with **React + Vite + TypeScript**. The whole deck is a single-page app: a fixed 16:9
stage that auto-scales to the viewport, with keyboard navigation, an overview grid, deep-linkable
slides, and embedded interactive elements.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Controls

| Key | Action |
| --- | --- |
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `1`–`9` | Jump to slide N |
| `O` | Toggle the overview grid (click any slide to jump) |
| `F` | Toggle fullscreen |
| `Esc` | Close the overview |

The current slide is reflected in the URL hash (e.g. `#7`), so any slide is directly linkable.

## Interactive / embedded elements

- **Slide 7 — "Step the loop":** a clickable agent-loop simulator
  ([`src/components/AgentLoopDemo.tsx`](src/components/AgentLoopDemo.tsx)) that walks through one
  perceive → reason → act → observe → reflect cycle on a real-feeling research task.
- **Slide 11 — "Explore the architecture":** a self-contained interactive explorer embedded in an
  `<iframe srcDoc>` ([`src/iframeContent.ts`](src/iframeContent.ts)). Click any layer of the stack
  to reveal what it does. Works fully offline.
- **Slide 18 — "Resources & links":** outbound links to further reading.

## Editing the content

All slide content lives in [`src/slides.tsx`](src/slides.tsx) as an array of `Slide` objects.
Each slide has a `title`, an optional `kind` (shown in the overview), and a `render()` function
returning JSX. Reusable layout pieces (cards, stats, the agent-loop diagram) are in
[`src/components/primitives.tsx`](src/components/primitives.tsx). Add, remove, or reorder slides
by editing the array — the navigation, progress bar, counter, and overview all update
automatically.

## Project layout

```
src/
  App.tsx                     # mounts the Deck
  slides.tsx                  # ← all presentation content
  types.ts                    # Slide interface
  iframeContent.ts            # the embedded architecture explorer (iframe srcDoc)
  index.css                   # global theme tokens
  deck.css                    # deck chrome + slide content styles
  components/
    Deck.tsx                  # navigation, scaling, overview, keyboard, hash sync
    primitives.tsx            # Card / Stat / LoopNode / Eyebrow building blocks
    AgentLoopDemo.tsx         # interactive loop stepper (slide 7)
    AgentLoopDemo.css
```

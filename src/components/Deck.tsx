import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Slide } from "../types";

const STAGE_W = 1280;
const STAGE_H = 720;

export default function Deck({ slides, deckTitle }: { slides: Slide[]; deckTitle: string }) {
  const [index, setIndex] = useState(() => readHash(slides.length));
  const [overview, setOverview] = useState(false);
  const [scale, setScale] = useState(1);
  const deckRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (next: number) => {
      setIndex((cur) => {
        const clamped = Math.max(0, Math.min(slides.length - 1, next));
        if (clamped !== cur) window.location.hash = String(clamped + 1);
        return clamped;
      });
    },
    [slides.length],
  );

  // Fit the fixed 1280x720 stage into the viewport.
  useLayoutEffect(() => {
    const fit = () => {
      const pad = 24;
      const w = window.innerWidth - pad * 2;
      const h = window.innerHeight - pad * 2;
      setScale(Math.min(w / STAGE_W, h / STAGE_H));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          setOverview(false);
          go(index + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          setOverview(false);
          go(index - 1);
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(slides.length - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "o":
        case "O":
        case "Escape":
          setOverview((v) => (e.key === "Escape" ? false : !v));
          break;
        default:
          if (/^[1-9]$/.test(e.key)) {
            // jump to first slide of that decile-ish? simpler: direct number if in range
            const n = Number(e.key) - 1;
            if (n < slides.length) go(n);
          }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go, slides.length]);

  // React to manual hash changes (deep links, back/forward)
  useEffect(() => {
    const onHash = () => setIndex(readHash(slides.length));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [slides.length]);

  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div className="deck" ref={deckRef}>
      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <div
        className="stage"
        style={{ transform: `scale(${scale})` }}
        role="region"
        aria-label="presentation slides"
      >
        {slides.map((s, i) => (
          <section
            key={i}
            className={`slide ${i === index ? "is-active" : ""}`}
            aria-hidden={i !== index}
          >
            {/* Only render content for nearby slides to keep iframes from all loading at once */}
            {Math.abs(i - index) <= 1 || i === index ? s.render() : null}
          </section>
        ))}
      </div>

      {/* chrome */}
      <div className="chrome controls">
        <button onClick={() => go(index - 1)} title="Previous (←)" aria-label="Previous slide">
          ‹
        </button>
        <button onClick={() => go(index + 1)} title="Next (→)" aria-label="Next slide">
          ›
        </button>
        <button onClick={() => setOverview((v) => !v)} title="Overview (O)" aria-label="Overview">
          ▦
        </button>
        <button onClick={toggleFullscreen} title="Fullscreen (F)" aria-label="Fullscreen">
          ⛶
        </button>
      </div>

      <div className="chrome deck-title-tag">{deckTitle}</div>
      <div className="chrome counter">
        <b>{String(index + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
      </div>

      {overview && (
        <Overview
          slides={slides}
          current={index}
          onPick={(i) => {
            setOverview(false);
            go(i);
          }}
          onClose={() => setOverview(false)}
        />
      )}
    </div>
  );
}

function Overview({
  slides,
  current,
  onPick,
  onClose,
}: {
  slides: Slide[];
  current: number;
  onPick: (i: number) => void;
  onClose: () => void;
}) {
  return (
    <div className="overview" onClick={onClose}>
      <h3>Overview — click a slide to jump, or press O / Esc to close</h3>
      <div className="overview-grid" onClick={(e) => e.stopPropagation()}>
        {slides.map((s, i) => (
          <button
            key={i}
            className={`ov-card ${i === current ? "current" : ""}`}
            onClick={() => onPick(i)}
          >
            <div className="ov-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="ov-t">{s.title}</div>
            {s.kind && <div className="ov-kind">{s.kind}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

function readHash(count: number): number {
  const n = Number(window.location.hash.replace("#", ""));
  if (Number.isFinite(n) && n >= 1 && n <= count) return n - 1;
  return 0;
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

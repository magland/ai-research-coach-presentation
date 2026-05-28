import type { ReactNode } from "react";

/** Eyebrow / kicker label above a title */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow anim">{children}</div>;
}

export function Card({
  icon,
  title,
  children,
  accent,
}: {
  icon?: ReactNode;
  title: string;
  children: ReactNode;
  accent?: 1 | 2 | 3;
}) {
  const cls = accent === 2 ? "card a2" : accent === 3 ? "card a3" : "card";
  return (
    <div className={`${cls} anim`}>
      {icon && <div className="c-icon">{icon}</div>}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function Stat({ num, label }: { num: ReactNode; label: ReactNode }) {
  return (
    <div className="stat anim">
      <div className="num">{num}</div>
      <div className="lbl">{label}</div>
    </div>
  );
}

export function LoopNode({
  icon,
  title,
  sub,
}: {
  icon: ReactNode;
  title: string;
  sub?: string;
}) {
  return (
    <div className="loop-node">
      <div className="ln-icon">{icon}</div>
      <div className="ln-t">{title}</div>
      {sub && <div className="ln-s">{sub}</div>}
    </div>
  );
}

export function Arrow() {
  return <div className="loop-arrow">→</div>;
}

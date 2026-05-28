import type { ReactNode } from "react";

export interface Slide {
  /** Short label used in the overview grid and progress tag */
  title: string;
  /** Slide category, shown in the overview grid */
  kind?: string;
  /** The slide body */
  render: () => ReactNode;
}

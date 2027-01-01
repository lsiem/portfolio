import type { CSSProperties } from "react";
import { LED_ROWS, LED_WORDS } from "@/lib/led-name";

/** The name in lit dots. Decorative: the heading text sits next to it. */
export function LedBoard() {
  return (
    <span aria-hidden="true" className="led-board block">
      <span className="led-words">
        {LED_WORDS.map((word) => (
          <svg
            key={word.text}
            viewBox={`0 0 ${word.cols} ${LED_ROWS}`}
            className="led-word"
            style={{ "--cols": word.cols, "--rows": LED_ROWS } as CSSProperties}
          >
            <path d={word.full} />
            <path d={word.dim} opacity="0.5" />
          </svg>
        ))}
      </span>
    </span>
  );
}

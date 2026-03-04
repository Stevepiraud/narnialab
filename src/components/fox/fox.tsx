"use client";

import type { FoxExpression } from "@/types";

/**
 * The Fox — NarniaLab's opinionated narrator.
 *
 * v1: Static SVG with 4 expression states.
 * v2: Rive animation with state machines for reactive behavior.
 *
 * Sits at z-index: 3 — always on top of weather and content.
 */
export function Fox({
  expression: _expression = "neutral",
  comment,
}: {
  expression?: FoxExpression;
  comment?: string;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-3">
      {/* Fox SVG / Rive canvas will render here */}
      <div className="h-16 w-16 rounded-full bg-lab-surface" />
      {comment && (
        <p className="mt-2 max-w-48 text-right text-xs italic text-lab-muted">
          {comment}
        </p>
      )}
    </div>
  );
}

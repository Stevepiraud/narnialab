"use client";

import type { WeatherState } from "@/types";

/**
 * Weather effects layer rendered between background and content.
 *
 * z-index: 1 — sits behind content (z-2) and fox (z-3).
 *
 * MVP: tsparticles with presets per weather state.
 * Upgrade path: swap internals to Three.js/R3F for cinematic effects.
 */
export function WeatherLayer() {
  // TODO: Fetch current weather state from Payload global
  const _state: WeatherState = "calm";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-1"
      aria-hidden="true"
    >
      {/* tsparticles canvas will render here */}
    </div>
  );
}

"use client";

import type { WeatherState } from "@/types";

/**
 * Ambient audio per weather state using Tone.js.
 *
 * - Plays on user interaction (not autoplay)
 * - Loops seamlessly, crossfades between states
 * - Mute toggle persisted in localStorage
 * - Respects prefers-reduced-motion by defaulting to muted
 */
export function WeatherAudio({ state: _state }: { state: WeatherState }) {
  // TODO: Implement with Tone.js
  return null;
}

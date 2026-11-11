"use client";

interface UseCountUpOptions {
  duration?: number;
  disabled?: boolean;
  decimals?: number;
}

/**
 * Returns the final metric value.
 *
 * This used to animate from 0 to `target` after mount, which meant the server-rendered HTML
 * (what Google and link previews read) showed "0+ Completed Shipments" and "0.0 / 5.0".
 * Real numbers in the first HTML matter more for trust and SEO than the animation, so the
 * value is now returned as-is. The signature is unchanged so callers need no edits.
 */
export function useCountUp(target: number, options: UseCountUpOptions = {}) {
  const { decimals = 0 } = options;
  return Number(target.toFixed(decimals));
}

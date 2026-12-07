"use client";

import { useEffect, useState } from "react";

/**
 * True once the page has loaded, `delayMs` has passed and the browser is idle.
 * Used to keep below-the-fold widgets (chat, toasts, modals) off the main thread
 * while the page is loading, which is what PageSpeed's Total Blocking Time measures.
 */
export function useDeferredMount(delayMs: number): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    let idle: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idle = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
        } else {
          setReady(true);
        }
      }, delayMs);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (timer !== undefined) window.clearTimeout(timer);
      if (idle !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [delayMs]);

  return ready;
}

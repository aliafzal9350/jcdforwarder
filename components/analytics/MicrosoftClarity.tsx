"use client";

import { useEffect } from "react";
import { useDeferredMount } from "@/hooks/useDeferredMount";

export function MicrosoftClarity({ projectId }: { projectId: string }) {
  const ready = useDeferredMount(1000);

  useEffect(() => {
    if (!ready) return;

    let cancelled = false;
    // Clarity reads the site's existing Google Consent Mode signals.
    void import("@microsoft/clarity").then(({ default: Clarity }) => {
      if (!cancelled) Clarity.init(projectId);
    }).catch(() => {
      // A blocked analytics chunk must not interfere with the site.
    });

    return () => {
      cancelled = true;
    };
  }, [projectId, ready]);

  return null;
}

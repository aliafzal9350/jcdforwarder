"use client";

import dynamic from "next/dynamic";
import { useDeferredMount } from "@/hooks/useDeferredMount";

// The launcher is a fixed overlay (no layout shift), so it can appear once the page is idle
// instead of competing with the page's own JS during load.
const SupportChatWidgetInner = dynamic(() => import("./SupportChatWidget").then((mod) => mod.SupportChatWidget), { ssr: false });

export function SupportChatWidget() {
  return useDeferredMount(1500) ? <SupportChatWidgetInner /> : null;
}

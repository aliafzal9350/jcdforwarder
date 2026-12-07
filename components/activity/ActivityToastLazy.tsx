"use client";

import dynamic from "next/dynamic";
import { useDeferredMount } from "@/hooks/useDeferredMount";

// Nothing is shown until a few seconds after load, so its JS is fetched only once the page is idle.
const ActivityToastInner = dynamic(() => import("./ActivityToast").then((mod) => mod.ActivityToast), { ssr: false });

export function ActivityToast() {
  return useDeferredMount(2500) ? <ActivityToastInner /> : null;
}

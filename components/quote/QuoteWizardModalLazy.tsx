"use client";

import dynamic from "next/dynamic";
import { useDeferredMount } from "@/hooks/useDeferredMount";
import { useQuoteModal } from "./QuoteModalContext";

// Renders nothing until the visitor opens it, so its JS loads once the page is idle,
// or immediately if someone opens the quote form before that.
const QuoteWizardModalInner = dynamic(() => import("./QuoteWizardModal").then((mod) => mod.QuoteWizardModal), { ssr: false });

export function QuoteWizardModal() {
  const { isOpen } = useQuoteModal();
  const idle = useDeferredMount(0);
  return isOpen || idle ? <QuoteWizardModalInner /> : null;
}

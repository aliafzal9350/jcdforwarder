"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

interface GoogleFundingChoices {
  callbackQueue?: Array<() => void>;
  showRevocationMessage?: () => void;
}

declare global {
  interface Window {
    googlefc?: GoogleFundingChoices;
  }
}

/**
 * Re-opens Google's consent message (AdSense "Privacy & messaging" CMP) so visitors can change their choice,
 * as the privacy policy promises. The CMP script arrives with the AdSense tag in app/layout.tsx.
 */
export function PrivacySettingsLink({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();

  const openSettings = () => {
    const fc = window.googlefc;
    if (fc?.showRevocationMessage) {
      fc.showRevocationMessage();
      return;
    }
    if (fc?.callbackQueue) {
      fc.callbackQueue.push(() => window.googlefc?.showRevocationMessage?.());
      return;
    }
    // No CMP (ad blocker, AdSense not configured yet, or a region it doesn't run in):
    // the policy's cookie section explains the browser controls and opt-out links instead.
    router.push("/privacy-policy#cookies");
  };

  return (
    <button type="button" onClick={openSettings} className={className}>
      {children}
    </button>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

const STORAGE_KEY = 'zakir_privacy_notice_ack';

export function CookiePrivacyNotice() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      const ack = window.localStorage.getItem(STORAGE_KEY);
      if (!ack) setDismissed(false);
    } catch {
      setDismissed(false);
    }
  }, []);

  const handleAcknowledge = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures
    }
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Privacy notice"
      className="fixed bottom-20 left-4 right-4 z-30 max-w-sm rounded-lg border border-[#17283D]/15 bg-white/95 p-3.5 shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs leading-relaxed text-[#343A40]">
          This website uses essential browser storage only to improve navigation and enquiry form
          usability. Read our{' '}
          <Link href="/privacy-policy" className="font-semibold text-[#17283D] underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={handleAcknowledge}
          aria-label="Dismiss privacy notice"
          className="shrink-0 cursor-pointer rounded p-1 text-[#343A40]/70 hover:bg-[#F4F5F6] hover:text-[#17283D]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

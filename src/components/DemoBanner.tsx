"use client";

import { useState, useEffect } from "react";

export default function DemoBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("zaika-demo-banner-dismissed");
    if (!dismissed) setIsVisible(true);
  }, []);

  const dismiss = () => {
    setIsVisible(false);
    localStorage.setItem("zaika-demo-banner-dismissed", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="relative z-[60] bg-gradient-to-r from-saffron/90 via-saffron to-saffron-light/90 text-primary py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
        <p className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
          This is a demo portfolio website — all information, images, and data are fictional
        </p>
        <button
          onClick={dismiss}
          className="flex-shrink-0 ml-2 p-1 hover:bg-primary/10 rounded transition-colors"
          aria-label="Dismiss banner"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// OfferBar.jsx
import React, { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "offerBarDismissed_v1";

export default function Offernavbar({
  message = "50% Off: Catch the Last Day of Insider Sale! Shop Now",
  bgColor = "bg-[#dcdad3]", // matches the example image tone
  textColor = "text-black",
  height = "h-9",
  maxWidth = "max-w-9xl",
  persist = true, // store dismissal in localStorage
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = persist && localStorage.getItem(STORAGE_KEY) === "1";
    if (!dismissed) {
      // small delay so it slides in nicely
      const t = setTimeout(() => setVisible(true), 150);
      return () => clearTimeout(t);
    }
  }, [persist]);

  const dismiss = useCallback(() => {
    setVisible(false);
    if (persist) localStorage.setItem(STORAGE_KEY, "1");
  }, [persist]);

  // support Esc key dismissal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dismiss]);

  if (!visible && persist && localStorage.getItem(STORAGE_KEY) === "1") {
    return null;
  }

  return (
    // slide in/out via transform + transition
    <div
      className={`relative top-0 left-0 right-0 z-50 ${bgColor} ${height} flex items-center justify-center h-[5vh] w-[100%]`}
      role="region"
      aria-label="Top offer"
      style={{ transition: "transform 300ms ease, opacity 300ms ease" }}
    >
      <div
        className={`w-full flex items-center justify-center ${textColor} ${maxWidth} mx-auto px-4 relative`}
        style={{
          transform: visible ? "translateY(0)" : "translateY(-110%)",
          opacity: visible ? 1 : 0,
          transition: "transform 350ms cubic-bezier(.2,.9,.2,1), opacity 350ms ease",
          height: "100%",
        }}
      >
        {/* Left empty spacer so text remains centered when close button exists */}
        <div className="absolute left-4 md:left-8 pointer-events-none" aria-hidden="true" />
        <div className="text-sm font-medium text-center truncate">
          {message}
        </div>

        {/* Close button */}
        <button
          onClick={dismiss}
          aria-label="Close offer"
          title="Close"
          className="absolute right-3 md:right-3 flex items-center justify-center p-1.5 rounded-full hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/10"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") dismiss();
          }}
        >
          {/* simple X icon (SVG) */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

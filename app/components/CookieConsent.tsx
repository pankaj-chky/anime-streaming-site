"use client";

import { useState, useEffect } from "react";

export function CookieConsent() {
  const [hasConsented, setHasConsented] = useState<boolean>(
    typeof window !== "undefined" && localStorage.getItem("cookie-consent") === "true"
  );

  useEffect(() => {
    if (hasConsented) return;
    localStorage.setItem("cookie-consent", "true");
    setHasConsented(true);
  }, [hasConsented]);

  if (hasConsented) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0c0f17]/95 backdrop-blur-xl border-t border-line px-4 py-3 text-center text-xs text-muted z-50">
      <p className="max-w-2xl mx-auto">
        We use cookies to enhance your browsing experience, serve personalized content, and analyze traffic. By clicking "Accept", you consent to our use of cookies.
      </p>
      <div className="mt-2 flex gap-2 justify-center">
        <button
          onClick={() => setHasConsented(true)}
          className="btn-primary text-xs py-1.5 px-4"
        >
          Accept
        </button>
        <button
          onClick={() => setHasConsented(true)}
          className="btn-ghost text-xs py-1.5 px-4"
        >
          Manage
        </button>
      </div>
    </div>
  );
}
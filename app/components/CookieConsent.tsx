"use client";
import { useState, useEffect } from "react";

export function CookieConsent() {
  const [hasConsented, setHasConsented] = useState<boolean | null>(null);
  const [manageOpen, setManageOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("cookie-consent");
    if (stored !== null) {
      setHasConsented(stored === "true");
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "true");
    setHasConsented(true);
    setManageOpen(false);
  };

  const handleManage = () => {
    setManageOpen(true);
  };

  const handleManageClose = () => {
    setManageOpen(false);
  };

  if (hasConsented === true) return null;

  return (
    <>
      {manageOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleManageClose}
          />
          <div
            className="relative bg-[var(--color-ink)] border border-border rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-parchment mb-4">Cookie Preferences</h3>
            <p className="text-muted text-sm mb-6">
              Manage how we use cookies and similar technologies on Anime Voyage.
            </p>
            <button
              onClick={handleAccept}
              className="btn-primary w-full py-2 mb-3"
            >
              Accept All Cookies
            </button>
            <button
              onClick={handleManageClose}
              className="btn-ghost w-full py-2"
            >
              Keep Current Settings
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed bottom-16 left-0 right-0 bg-[var(--color-ink)]/95 backdrop-blur-xl border-t border-border px-4 py-3 text-center text-xs text-muted z-[60]">
          <p className="max-w-2xl mx-auto mb-3">
            We use cookies to enhance your browsing experience, serve personalized content, and analyze traffic. By clicking "Accept", you consent to our use of cookies.
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={handleAccept}
              className="btn-primary text-xs py-1.5 px-4"
            >
              Accept
            </button>
            <button
              onClick={handleManage}
              className="btn-ghost text-xs py-1.5 px-4"
            >
              Manage
            </button>
          </div>
        </div>
      )}
    </>
  );
}
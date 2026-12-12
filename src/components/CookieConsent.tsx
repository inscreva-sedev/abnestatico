"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("abn_cookie_consent");
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = (accepted: boolean) => {
    setLeaving(true);
    setTimeout(() => {
      localStorage.setItem("abn_cookie_consent", accepted ? "accepted" : "declined");
      setVisible(false);
      setLeaving(false);
    }, 350);
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes slideUpCookie {
          from { transform: translateX(-50%) translateY(120%); opacity: 0; }
          to   { transform: translateX(-50%) translateY(0);   opacity: 1; }
        }
        @keyframes slideDownCookie {
          from { transform: translateX(-50%) translateY(0);   opacity: 1; }
          to   { transform: translateX(-50%) translateY(120%); opacity: 0; }
        }
        .cookie-banner {
          animation: slideUpCookie 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .cookie-banner.leaving {
          animation: slideDownCookie 0.35s ease-in forwards;
        }
      `}</style>

      <div
        className={leaving ? "cookie-banner leaving" : "cookie-banner"}
        role="dialog"
        aria-live="polite"
        aria-label="Aviso de cookies"
        style={{
          position: "fixed",
          bottom: "0.75rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9999,
          width: "min(460px, calc(100vw - 2rem))",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "999px",
          padding: "0.42rem 0.65rem 0.42rem 0.85rem",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
          display: "flex",
          gap: "0.6rem",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: "0.95rem", lineHeight: 1, flexShrink: 0 }}>🍪</span>
          <p style={{ color: "#1e293b", margin: 0, fontSize: "0.74rem", fontWeight: 600, lineHeight: 1.25 }}>
            Usamos cookies para melhorar a navegação.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.35rem", flexShrink: 0, alignItems: "center" }}>
          <button
            onClick={() => dismiss(false)}
            style={{
              background: "#f1f5f9",
              border: "1px solid #cbd5e1",
              color: "#475569",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "0.7rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            Recusar
          </button>
          <button
            onClick={() => dismiss(true)}
            style={{
              background: "var(--primary)",
              border: "none",
              color: "#ffffff",
              padding: "4px 11px",
              borderRadius: "999px",
              fontSize: "0.7rem",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            Aceitar
          </button>
        </div>
      </div>
    </>
  );
}

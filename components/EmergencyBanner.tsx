"use client";

import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";

export default function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "#D97706",
        color: "#ffffff",
        minHeight: "48px",
      }}
      className="w-full flex items-center justify-between px-4 py-2 gap-3"
    >
      {/* Left: icon + message */}
      <div className="flex items-center gap-3 flex-1 flex-wrap">
        <AlertTriangle
          size={24}
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        />
        <p
          style={{
            fontSize: "18px",
            fontWeight: 700,
            lineHeight: "1.4",
            margin: 0,
          }}
        >
          Being scammed right now? Call{" "}
          <a
            href="tel:8173924222"
            style={{
              color: "#ffffff",
              textDecoration: "underline",
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
            aria-label="Call Fort Worth Police at 8 1 7, 3 9 2, 4 2 2 2"
          >
            817-392-4222
          </a>{" "}
          (Fort Worth Police) or{" "}
          <a
            href="tel:911"
            style={{
              color: "#ffffff",
              textDecoration: "underline",
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
            aria-label="Call 9 1 1"
          >
            911
          </a>
        </p>
      </div>

      {/* Dismiss button */}
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss emergency banner"
        style={{
          flexShrink: 0,
          minWidth: "48px",
          minHeight: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "#ffffff",
          borderRadius: "4px",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.15)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "transparent")
        }
      >
        <X size={22} aria-hidden="true" />
      </button>
    </div>
  );
}

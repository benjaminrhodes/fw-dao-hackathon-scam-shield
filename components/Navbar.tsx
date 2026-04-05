"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Scams", href: "/browse" },
  { label: "Report", href: "/report" },
  { label: "Quiz", href: "/quiz" },
  { label: "Resources", href: "/resources" },
];

const FONT_SIZE_CYCLE = ["normal", "large", "x-large"] as const;
type FontSize = (typeof FONT_SIZE_CYCLE)[number];

function AccessibilityToggle() {
  const [currentSize, setCurrentSize] = useState<FontSize>("normal");

  const cycleSize = useCallback(() => {
    setCurrentSize((prev) => {
      const currentIndex = FONT_SIZE_CYCLE.indexOf(prev);
      const nextIndex = (currentIndex + 1) % FONT_SIZE_CYCLE.length;
      const nextSize = FONT_SIZE_CYCLE[nextIndex];
      document.documentElement.setAttribute("data-font-size", nextSize);
      return nextSize;
    });
  }, []);

  const label =
    currentSize === "normal"
      ? "A+"
      : currentSize === "large"
        ? "A++"
        : "A";

  const ariaLabel =
    currentSize === "normal"
      ? "Increase font size to large"
      : currentSize === "large"
        ? "Increase font size to extra large"
        : "Reset font size to normal";

  return (
    <button
      onClick={cycleSize}
      aria-label={ariaLabel}
      title={ariaLabel}
      style={{
        minWidth: 48,
        minHeight: 48,
        padding: "0 12px",
        backgroundColor: "rgba(255,255,255,0.15)",
        color: "#ffffff",
        border: "2px solid rgba(255,255,255,0.4)",
        borderRadius: 6,
        fontWeight: 700,
        fontSize: 16,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        letterSpacing: "0.03em",
        transition: "background-color 0.2s",
        flexShrink: 0,
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
          "rgba(255,255,255,0.25)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
          "rgba(255,255,255,0.15)")
      }
    >
      {label}
    </button>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const closeMobile = () => setMobileOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        backgroundColor: "#1E3A5F",
        color: "#ffffff",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
      }}
    >
      {/* Main bar */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          height: 68,
          gap: 16,
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          aria-label="FW Scam Shield — Home"
          onClick={closeMobile}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            color: "#ffffff",
            flexShrink: 0,
          }}
        >
          <Shield
            size={32}
            strokeWidth={2.5}
            aria-hidden="true"
            color="#7EC8E3"
          />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              whiteSpace: "nowrap",
            }}
          >
            FW Scam Shield
          </span>
        </Link>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Desktop nav links */}
        <ul
          role="list"
          style={{
            display: "none",
            listStyle: "none",
            margin: 0,
            padding: 0,
            alignItems: "center",
            gap: 4,
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 48,
                  padding: "0 14px",
                  textDecoration: "none",
                  color: "#ffffff",
                  fontSize: 18,
                  fontWeight: isActive(href) ? 700 : 400,
                  borderRadius: 6,
                  backgroundColor: isActive(href)
                    ? "rgba(255,255,255,0.2)"
                    : "transparent",
                  borderBottom: isActive(href)
                    ? "3px solid #7EC8E3"
                    : "3px solid transparent",
                  transition: "background-color 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Accessibility toggle (always visible) */}
        <AccessibilityToggle />

        {/* Hamburger — mobile only */}
        <button
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={toggleMobile}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 48,
            minHeight: 48,
            background: "none",
            border: "none",
            color: "#ffffff",
            cursor: "pointer",
            borderRadius: 6,
            padding: 4,
            flexShrink: 0,
          }}
          className="hamburger-btn"
        >
          {mobileOpen ? (
            <X size={28} aria-hidden="true" />
          ) : (
            <Menu size={28} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          role="menu"
          style={{
            backgroundColor: "#162D4A",
            borderTop: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <ul
            role="list"
            style={{
              listStyle: "none",
              margin: 0,
              padding: "8px 0",
            }}
          >
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href} role="none">
                <Link
                  href={href}
                  role="menuitem"
                  aria-current={isActive(href) ? "page" : undefined}
                  onClick={closeMobile}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    minHeight: 56,
                    padding: "0 24px",
                    textDecoration: "none",
                    color: "#ffffff",
                    fontSize: 20,
                    fontWeight: isActive(href) ? 700 : 400,
                    backgroundColor: isActive(href)
                      ? "rgba(255,255,255,0.12)"
                      : "transparent",
                    borderLeft: isActive(href)
                      ? "4px solid #7EC8E3"
                      : "4px solid transparent",
                    transition: "background-color 0.15s",
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Responsive styles via a style tag */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .hamburger-btn {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
          .hamburger-btn {
            display: flex !important;
          }
        }
        a:hover {
          background-color: rgba(255,255,255,0.12) !important;
        }
      `}</style>
    </nav>
  );
}

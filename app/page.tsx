"use client";

import Link from "next/link";
import { Shield, Search, FileWarning, Brain, AlertTriangle, ChevronRight } from "lucide-react";
import ScamCard from "@/components/ScamCard";
import scamsData from "@/data/scams.json";
import type { ScamEntry } from "@/lib/types";

const allScams = scamsData as ScamEntry[];
const highRiskScams = allScams.filter((s) => s.riskLevel === "high").slice(0, 3);

// ─── colour tokens ────────────────────────────────────────────────────────────
const PRIMARY   = "#1E3A5F";
const ACCENT    = "#D97706";
const BG        = "#F9FAFB";
const WHITE     = "#ffffff";

export default function HomePage() {
  return (
    <div style={{ backgroundColor: BG, minHeight: "100vh" }}>

      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: PRIMARY,
          color: WHITE,
          padding: "64px 24px",
          textAlign: "center",
        }}
        aria-labelledby="hero-heading"
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255,255,255,0.12)",
              borderRadius: "50%",
              width: 88,
              height: 88,
              marginBottom: 24,
            }}
            aria-hidden="true"
          >
            <Shield size={52} strokeWidth={1.8} color={WHITE} />
          </div>

          <h1
            id="hero-heading"
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: WHITE,
            }}
          >
            FW Scam Shield
          </h1>

          <p
            style={{
              margin: "0 auto",
              maxWidth: 600,
              fontSize: "clamp(18px, 2.5vw, 22px)",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            Protecting Fort Worth residents from fraud and scams
          </p>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "center",
            }}
          >
            <Link
              href="/browse"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: ACCENT,
                color: WHITE,
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 18,
                fontWeight: 700,
                textDecoration: "none",
                minHeight: 52,
              }}
            >
              Browse Scams <ChevronRight size={20} aria-hidden="true" />
            </Link>
            <Link
              href="/report"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "transparent",
                color: WHITE,
                border: "2px solid rgba(255,255,255,0.6)",
                borderRadius: 8,
                padding: "14px 28px",
                fontSize: 18,
                fontWeight: 700,
                textDecoration: "none",
                minHeight: 52,
              }}
            >
              Report a Scam
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. ACTION CARDS ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="actions-heading"
        style={{ padding: "56px 24px", maxWidth: 1100, margin: "0 auto" }}
      >
        <h2
          id="actions-heading"
          style={{
            margin: "0 0 36px",
            fontSize: "clamp(24px, 3.5vw, 34px)",
            fontWeight: 800,
            color: PRIMARY,
            textAlign: "center",
          }}
        >
          How Can We Help You?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {/* Browse Known Scams */}
          <ActionCard
            href="/browse"
            icon={<Search size={36} strokeWidth={1.8} color={PRIMARY} aria-hidden="true" />}
            title="Browse Known Scams"
            description="Explore our database of scams targeting Fort Worth and DFW residents. Learn how each scam works before it reaches you."
          />

          {/* Report a Scam */}
          <ActionCard
            href="/report"
            icon={<FileWarning size={36} strokeWidth={1.8} color={PRIMARY} aria-hidden="true" />}
            title="Report a Scam"
            description="Encountered a suspicious call, email, or message? Report it here to help protect your neighbours in the community."
          />

          {/* Test Your Knowledge */}
          <ActionCard
            href="/quiz"
            icon={<Brain size={36} strokeWidth={1.8} color={PRIMARY} aria-hidden="true" />}
            title="Test Your Knowledge"
            description="Take our interactive quiz and find out how well you can spot a scam. Practice makes perfect — and could save you money."
          />
        </div>
      </section>

      {/* ── 3. STATS BANNER ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="stats-heading"
        style={{
          backgroundColor: "#FEF3C7",
          borderTop: `4px solid ${ACCENT}`,
          borderBottom: `4px solid ${ACCENT}`,
          padding: "44px 24px",
        }}
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              marginBottom: 24,
            }}
          >
            <AlertTriangle
              size={40}
              strokeWidth={2}
              color={ACCENT}
              style={{ flexShrink: 0, marginTop: 2 }}
              aria-hidden="true"
            />
            <h2
              id="stats-heading"
              style={{
                margin: 0,
                fontSize: "clamp(22px, 3vw, 28px)",
                fontWeight: 800,
                color: "#92400E",
                lineHeight: 1.3,
              }}
            >
              Why This Matters
            </h2>
          </div>

          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <li
              style={{
                fontSize: "clamp(18px, 2.2vw, 22px)",
                lineHeight: 1.55,
                color: "#78350F",
                paddingLeft: 24,
                borderLeft: `4px solid ${ACCENT}`,
              }}
            >
              In 2023, Americans age 60+ reported losing{" "}
              <strong style={{ color: "#92400E" }}>$3.4 billion</strong> to
              fraud — a{" "}
              <strong style={{ color: "#92400E" }}>10% increase</strong> from
              2022.
            </li>
            <li
              style={{
                fontSize: "clamp(18px, 2.2vw, 22px)",
                lineHeight: 1.55,
                color: "#78350F",
                paddingLeft: 24,
                borderLeft: `4px solid ${ACCENT}`,
              }}
            >
              Fort Worth seniors are among the{" "}
              <strong style={{ color: "#92400E" }}>most targeted</strong> in
              Texas.
            </li>
          </ul>

          <p
            style={{
              marginTop: 24,
              fontSize: 15,
              color: "#A16207",
              fontStyle: "italic",
            }}
          >
            Source: Federal Trade Commission (FTC) Consumer Sentinel Network,
            2023 Report; FBI Internet Crime Complaint Center (IC3) Elder Fraud
            Report, 2023.
          </p>
        </div>
      </section>

      {/* ── 4. HIGH RISK SCAMS ──────────────────────────────────────────────── */}
      {highRiskScams.length > 0 && (
        <section
          aria-labelledby="trending-heading"
          style={{ padding: "56px 24px", maxWidth: 1100, margin: "0 auto" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <h2
              id="trending-heading"
              style={{
                margin: 0,
                fontSize: "clamp(24px, 3.5vw, 34px)",
                fontWeight: 800,
                color: PRIMARY,
              }}
            >
              High Risk Scams in DFW
            </h2>
            <Link
              href="/browse"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 18,
                fontWeight: 700,
                color: PRIMARY,
                textDecoration: "none",
                borderBottom: `2px solid ${PRIMARY}`,
                paddingBottom: 2,
                minHeight: 48,
              }}
              aria-label="View all scams in our database"
            >
              View All Scams <ChevronRight size={20} aria-hidden="true" />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {highRiskScams.map((scam) => (
              <ScamCard key={scam.id} entry={scam} />
            ))}
          </div>
        </section>
      )}

      {/* Safety tip footer strip */}
      <div
        style={{
          backgroundColor: "#ECFDF5",
          borderTop: "2px solid #059669",
          padding: "20px 24px",
          textAlign: "center",
        }}
        role="note"
      >
        <p
          style={{
            margin: 0,
            fontSize: 18,
            color: "#065F46",
            fontWeight: 600,
            maxWidth: 800,
            marginInline: "auto",
          }}
        >
          Remember: A legitimate government agency, bank, or business will{" "}
          <strong>never</strong> ask you to pay with gift cards, wire transfers,
          or cryptocurrency.
        </p>
      </div>
    </div>
  );
}

// ─── Internal helper component ────────────────────────────────────────────────

interface ActionCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ActionCard({ href, icon, title, description }: ActionCardProps) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        backgroundColor: WHITE,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.09)",
        padding: "32px 28px",
        textDecoration: "none",
        color: "inherit",
        minHeight: 200,
        border: "2px solid transparent",
        transition: "box-shadow 0.2s, border-color 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.boxShadow = "0 6px 24px rgba(0,0,0,0.15)";
        el.style.borderColor = PRIMARY;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.boxShadow = "0 2px 10px rgba(0,0,0,0.09)";
        el.style.borderColor = "transparent";
      }}
      aria-label={title}
    >
      <div aria-hidden="true">{icon}</div>

      <h3
        style={{
          margin: 0,
          fontSize: "clamp(20px, 2.5vw, 24px)",
          fontWeight: 800,
          color: PRIMARY,
          lineHeight: 1.25,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          margin: 0,
          fontSize: 18,
          color: "#374151",
          lineHeight: 1.6,
          flex: 1,
        }}
      >
        {description}
      </p>

      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 17,
          fontWeight: 700,
          color: ACCENT,
          marginTop: 4,
        }}
        aria-hidden="true"
      >
        Learn more <ChevronRight size={18} />
      </span>
    </Link>
  );
}

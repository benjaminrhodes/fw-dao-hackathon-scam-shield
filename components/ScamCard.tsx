"use client";

import Link from "next/link";
import type { ScamEntry } from "@/lib/types";
import { getCategoryMeta } from "@/lib/categoryUtils";
import RiskBadge from "@/components/RiskBadge";

interface ScamCardProps {
  entry: ScamEntry;
}

export default function ScamCard({ entry }: ScamCardProps) {
  const { icon: Icon, label: categoryLabel } = getCategoryMeta(entry.category);

  return (
    <article
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
        padding: "20px 20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "box-shadow 0.2s ease",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 6px 20px rgba(0,0,0,0.16)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 2px 8px rgba(0,0,0,0.10)";
      }}
    >
      {/* Category header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: "#1E3A5F",
        }}
      >
        <Icon size={22} strokeWidth={2} aria-hidden="true" />
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#4B5563",
          }}
        >
          {categoryLabel} Scam
        </span>
      </div>

      {/* Title */}
      <h2
        style={{
          margin: 0,
          fontSize: 18,
          fontWeight: 700,
          color: "#111827",
          lineHeight: 1.3,
        }}
      >
        {entry.title}
      </h2>

      {/* Description — 2 lines max */}
      <p
        style={{
          margin: 0,
          fontSize: 15,
          color: "#4B5563",
          lineHeight: 1.55,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {entry.description}
      </p>

      {/* Footer row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 4,
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <RiskBadge riskLevel={entry.riskLevel} />

        <Link
          href={`/scam/${entry.id}`}
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: "#1E3A5F",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "4px 0",
            borderBottom: "2px solid transparent",
            transition: "border-color 0.15s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
              "#1E3A5F";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
              "transparent";
          }}
          aria-label={`Learn more about ${entry.title}`}
        >
          Learn More →
        </Link>
      </div>
    </article>
  );
}

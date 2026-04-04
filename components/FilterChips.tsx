"use client";

import type { ScamCategory } from "@/lib/types";
import { ALL_CATEGORIES, getCategoryMeta } from "@/lib/categoryUtils";

interface FilterChipsProps {
  categories: ScamCategory[];
  onToggle: (cat: ScamCategory) => void;
}

export default function FilterChips({ categories, onToggle }: FilterChipsProps) {
  const selectedSet = new Set(categories);

  return (
    <div
      role="group"
      aria-label="Filter by scam category"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        overflowX: "auto",
        paddingBottom: 4,
      }}
    >
      <style>{`
        @media (max-width: 639px) {
          .filter-chips-inner {
            flex-wrap: nowrap !important;
          }
        }
      `}</style>

      <div
        className="filter-chips-inner"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {ALL_CATEGORIES.map((cat) => {
          const { icon: Icon, label } = getCategoryMeta(cat);
          const isSelected = selectedSet.has(cat);

          return (
            <button
              key={cat}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              aria-label={`${isSelected ? "Remove" : "Add"} ${label} filter`}
              onClick={() => onToggle(cat)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                minHeight: 48,
                padding: "0 16px",
                borderRadius: 9999,
                border: isSelected ? "2px solid #1E3A5F" : "2px solid #D1D5DB",
                backgroundColor: isSelected ? "#1E3A5F" : "#ffffff",
                color: isSelected ? "#ffffff" : "#374151",
                fontWeight: isSelected ? 700 : 500,
                fontSize: 15,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "background-color 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                if (!isSelected) {
                  el.style.backgroundColor = "#F3F4F6";
                  el.style.borderColor = "#9CA3AF";
                }
                el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                if (!isSelected) {
                  el.style.backgroundColor = "#ffffff";
                  el.style.borderColor = "#D1D5DB";
                }
                el.style.boxShadow = "none";
              }}
            >
              <Icon size={16} strokeWidth={2} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

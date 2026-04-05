"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import scamsData from "@/data/scams.json";
import type { ScamEntry, ScamCategory } from "@/lib/types";
import ScamCard from "@/components/ScamCard";
import FilterChips from "@/components/FilterChips";

const allScams = scamsData as ScamEntry[];

type RiskFilter = "all" | "high" | "medium" | "low";
type SortBy = "risk" | "newest" | "alpha";

const RISK_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

const RISK_BUTTONS: { label: string; value: RiskFilter }[] = [
  { label: "All Risks", value: "all" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
];

const SORT_OPTIONS: { label: string; value: SortBy }[] = [
  { label: "Highest Risk", value: "risk" },
  { label: "Newest", value: "newest" },
  { label: "A–Z", value: "alpha" },
];

const RISK_BUTTON_COLORS: Record<
  RiskFilter,
  { bg: string; border: string; color: string }
> = {
  all: { bg: "#1E3A5F", border: "#1E3A5F", color: "#ffffff" },
  high: { bg: "#DC2626", border: "#DC2626", color: "#ffffff" },
  medium: { bg: "#D97706", border: "#D97706", color: "#ffffff" },
  low: { bg: "#16A34A", border: "#16A34A", color: "#ffffff" },
};

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<ScamCategory[]>(
    []
  );
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("risk");

  const handleCategoryToggle = (cat: ScamCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let results = allScams.filter((entry) => {
      // 1. Search filter
      if (query) {
        const inTitle = entry.title.toLowerCase().includes(query);
        const inDesc = entry.description.toLowerCase().includes(query);
        const inFlags = entry.redFlags.some((f) =>
          f.toLowerCase().includes(query)
        );
        if (!inTitle && !inDesc && !inFlags) return false;
      }

      // 2. Category filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(entry.category)
      ) {
        return false;
      }

      // 3. Risk level filter
      if (riskFilter !== "all" && entry.riskLevel !== riskFilter) {
        return false;
      }

      return true;
    });

    // 4. Sort
    results = [...results].sort((a, b) => {
      if (sortBy === "risk") {
        return RISK_ORDER[a.riskLevel] - RISK_ORDER[b.riskLevel];
      }
      if (sortBy === "newest") {
        return (
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
        );
      }
      // alpha
      return a.title.localeCompare(b.title);
    });

    return results;
  }, [searchQuery, selectedCategories, riskFilter, sortBy]);

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#F9FAFB",
        padding: "40px 16px 80px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Page heading */}
        <header style={{ marginBottom: 36 }}>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 800,
              color: "#1E3A5F",
              lineHeight: 1.2,
            }}
          >
            Browse Scam Alerts
          </h1>
          <p
            style={{
              margin: "10px 0 0",
              fontSize: 18,
              color: "#4B5563",
              lineHeight: 1.5,
            }}
          >
            Search and filter scams reported in the Dallas–Fort Worth area to
            stay informed and protected.
          </p>
        </header>

        {/* Search bar */}
        <section aria-label="Search scams" style={{ marginBottom: 28 }}>
          <label
            htmlFor="scam-search"
            style={{
              display: "block",
              fontSize: 16,
              fontWeight: 700,
              color: "#1E3A5F",
              marginBottom: 8,
            }}
          >
            Search Scams
          </label>
          <div style={{ position: "relative", maxWidth: 600 }}>
            <Search
              size={22}
              strokeWidth={2}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6B7280",
                pointerEvents: "none",
              }}
            />
            <input
              id="scam-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scams..."
              aria-label="Search scams by title, description, or warning signs"
              style={{
                width: "100%",
                minHeight: 52,
                paddingLeft: 50,
                paddingRight: 16,
                fontSize: 18,
                color: "#111827",
                backgroundColor: "#ffffff",
                border: "2px solid #D1D5DB",
                borderRadius: 10,
                outline: "none",
                boxSizing: "border-box",
                transition: "border-color 0.15s, box-shadow 0.15s",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#1E3A5F";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(30,58,95,0.18)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#D1D5DB";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
        </section>

        {/* Category filter */}
        <section aria-label="Filter by category" style={{ marginBottom: 28 }}>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: 16,
              fontWeight: 700,
              color: "#1E3A5F",
            }}
          >
            Filter by Category
          </p>
          <FilterChips
            categories={selectedCategories}
            onToggle={handleCategoryToggle}
          />
          {selectedCategories.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedCategories([])}
              style={{
                marginTop: 10,
                background: "none",
                border: "none",
                color: "#D97706",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                padding: "4px 0",
                textDecoration: "underline",
                textUnderlineOffset: 3,
              }}
            >
              Clear category filters
            </button>
          )}
        </section>

        {/* Risk level + Sort row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            alignItems: "flex-start",
            marginBottom: 32,
          }}
        >
          {/* Risk level filter */}
          <section aria-label="Filter by risk level">
            <p
              style={{
                margin: "0 0 10px",
                fontSize: 16,
                fontWeight: 700,
                color: "#1E3A5F",
              }}
            >
              Risk Level
            </p>
            <div
              role="group"
              aria-label="Risk level filter"
              style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
            >
              {RISK_BUTTONS.map(({ label, value }) => {
                const isActive = riskFilter === value;
                const activeStyle = RISK_BUTTON_COLORS[value];
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setRiskFilter(value)}
                    style={{
                      minHeight: 48,
                      minWidth: 80,
                      padding: "0 20px",
                      borderRadius: 9999,
                      border: isActive
                        ? `2px solid ${activeStyle.border}`
                        : "2px solid #D1D5DB",
                      backgroundColor: isActive
                        ? activeStyle.bg
                        : "#ffffff",
                      color: isActive ? activeStyle.color : "#374151",
                      fontSize: 16,
                      fontWeight: isActive ? 700 : 500,
                      cursor: "pointer",
                      transition:
                        "background-color 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = "#F3F4F6";
                        e.currentTarget.style.borderColor = "#9CA3AF";
                      }
                      e.currentTarget.style.boxShadow =
                        "0 2px 6px rgba(0,0,0,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = "#ffffff";
                        e.currentTarget.style.borderColor = "#D1D5DB";
                      }
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Sort dropdown */}
          <section aria-label="Sort results">
            <label
              htmlFor="sort-select"
              style={{
                display: "block",
                fontSize: 16,
                fontWeight: 700,
                color: "#1E3A5F",
                marginBottom: 10,
              }}
            >
              Sort By
            </label>
            <div style={{ position: "relative", display: "inline-block" }}>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                style={{
                  appearance: "none",
                  minHeight: 48,
                  paddingLeft: 16,
                  paddingRight: 44,
                  fontSize: 16,
                  fontWeight: 500,
                  color: "#111827",
                  backgroundColor: "#ffffff",
                  border: "2px solid #D1D5DB",
                  borderRadius: 10,
                  cursor: "pointer",
                  outline: "none",
                  transition: "border-color 0.15s, box-shadow 0.15s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#1E3A5F";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(30,58,95,0.18)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#D1D5DB";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {SORT_OPTIONS.map(({ label, value }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              {/* Custom chevron */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  color: "#6B7280",
                  fontSize: 14,
                  lineHeight: 1,
                }}
              >
                ▾
              </span>
            </div>
          </section>
        </div>

        {/* Results count */}
        <p
          aria-live="polite"
          aria-atomic="true"
          style={{
            margin: "0 0 20px",
            fontSize: 17,
            fontWeight: 600,
            color: "#4B5563",
          }}
        >
          Showing{" "}
          <span style={{ color: "#1E3A5F", fontWeight: 800 }}>
            {filteredAndSorted.length}
          </span>{" "}
          of{" "}
          <span style={{ color: "#1E3A5F", fontWeight: 800 }}>
            {allScams.length}
          </span>{" "}
          scam{allScams.length !== 1 ? "s" : ""}
        </p>

        {/* Results grid or empty state */}
        {filteredAndSorted.length === 0 ? (
          <div
            role="status"
            style={{
              textAlign: "center",
              padding: "72px 24px",
              backgroundColor: "#ffffff",
              borderRadius: 16,
              border: "2px dashed #D1D5DB",
            }}
          >
            <p
              style={{
                fontSize: 56,
                margin: "0 0 16px",
                lineHeight: 1,
              }}
              aria-hidden="true"
            >
              🔍
            </p>
            <p
              style={{
                margin: "0 0 8px",
                fontSize: 22,
                fontWeight: 700,
                color: "#1E3A5F",
              }}
            >
              No scams match your filters
            </p>
            <p
              style={{
                margin: "0 0 24px",
                fontSize: 17,
                color: "#6B7280",
                lineHeight: 1.5,
              }}
            >
              Try adjusting your search or clearing some filters to see more
              results.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
                setRiskFilter("all");
                setSortBy("risk");
              }}
              style={{
                minHeight: 48,
                padding: "0 28px",
                borderRadius: 9999,
                border: "none",
                backgroundColor: "#D97706",
                color: "#ffffff",
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
                transition: "background-color 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#B45309";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.18)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#D97706";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: 24,
            }}
          >
            {filteredAndSorted.map((entry) => (
              <ScamCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

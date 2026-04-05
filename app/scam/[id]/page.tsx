import scamsData from "@/data/scams.json";
import type { ScamEntry } from "@/lib/types";
import { getCategoryMeta } from "@/lib/categoryUtils";
import { notFound } from "next/navigation";
import Link from "next/link";
import RiskBadge from "@/components/RiskBadge";
import { AlertTriangle, CheckCircle, ArrowLeft, FileText } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const scam = (scamsData as ScamEntry[]).find((s) => s.id === id);
  return {
    title: scam ? `${scam.title} — FW Scam Shield` : "Scam Not Found",
  };
}

export default async function ScamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const allScams = scamsData as ScamEntry[];
  const scam = allScams.find((s) => s.id === id);
  if (!scam) notFound();

  const categoryMeta = getCategoryMeta(scam.category);
  const CategoryIcon = categoryMeta.icon;

  const relatedScams = allScams
    .filter((s) => s.category === scam.category && s.id !== scam.id)
    .slice(0, 3);

  return (
    <main
      style={{
        backgroundColor: "#F3F4F6",
        minHeight: "100vh",
        padding: "32px 16px 64px",
      }}
    >
      <div style={{ maxWidth: 768, margin: "0 auto" }}>

        {/* ── Back link ── */}
        <Link
          href="/browse"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            color: "#1E3A5F",
            fontSize: 18,
            fontWeight: 600,
            textDecoration: "none",
            marginBottom: 28,
          }}
        >
          <ArrowLeft size={20} aria-hidden="true" />
          Back to All Scams
        </Link>

        {/* ── Header area ── */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 12,
            padding: "28px 32px",
            marginBottom: 24,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          }}
        >
          {/* Category badge + Risk badge row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            {/* Category badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#EFF6FF",
                color: "#1E3A5F",
                borderRadius: 9999,
                padding: "5px 14px",
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "0.03em",
              }}
            >
              <CategoryIcon size={16} aria-hidden="true" />
              {categoryMeta.label}
            </span>

            <RiskBadge riskLevel={scam.riskLevel} />
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.2,
              marginBottom: 14,
              marginTop: 0,
            }}
          >
            {scam.title}
          </h1>

          {/* Metadata row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 24px",
              fontSize: 15,
              color: "#6B7280",
            }}
          >
            {scam.targetDemographic && (
              <span>
                <strong style={{ color: "#374151" }}>Target:</strong>{" "}
                {scam.targetDemographic}
              </span>
            )}
            {scam.source && (
              <span>
                <strong style={{ color: "#374151" }}>Source:</strong>{" "}
                {scam.source}
              </span>
            )}
            <span>
              <strong style={{ color: "#374151" }}>Last updated:</strong>{" "}
              {scam.lastUpdated}
            </span>
            {scam.reportedInDFW && (
              <span
                style={{
                  color: "#DC2626",
                  fontWeight: 700,
                }}
              >
                Reported in DFW area
              </span>
            )}
          </div>
        </div>

        {/* ── What is this scam? ── */}
        <section style={{ marginBottom: 24 }} aria-labelledby="section-what">
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 12,
              padding: "28px 32px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              id="section-what"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#111827",
                marginTop: 0,
                marginBottom: 14,
              }}
            >
              What is this scam?
            </h2>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "#1F2937",
                margin: 0,
              }}
            >
              {scam.description}
            </p>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section
          style={{ marginBottom: 24 }}
          aria-labelledby="section-how-it-works"
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 12,
              padding: "28px 32px",
              borderLeft: "6px solid #1E3A5F",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              id="section-how-it-works"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#1E3A5F",
                marginTop: 0,
                marginBottom: 14,
              }}
            >
              How It Works
            </h2>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "#1F2937",
                margin: 0,
              }}
            >
              {scam.howItWorks}
            </p>
          </div>
        </section>

        {/* ── Red Flags ── */}
        <section
          style={{ marginBottom: 24 }}
          aria-labelledby="section-red-flags"
        >
          <div
            style={{
              backgroundColor: "#FEF3C7",
              borderRadius: 12,
              padding: "28px 32px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <h2
              id="section-red-flags"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#92400E",
                marginTop: 0,
                marginBottom: 18,
              }}
            >
              Red Flags to Watch For
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {scam.redFlags.map((flag, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    fontSize: 18,
                    lineHeight: 1.6,
                    color: "#1F2937",
                  }}
                >
                  <AlertTriangle
                    size={22}
                    color="#D97706"
                    strokeWidth={2.5}
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Protection Tips ── */}
        <section
          style={{ marginBottom: 24 }}
          aria-labelledby="section-protection"
        >
          <div
            style={{
              backgroundColor: "#D1FAE5",
              borderRadius: 12,
              padding: "28px 32px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <h2
              id="section-protection"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#065F46",
                marginTop: 0,
                marginBottom: 18,
              }}
            >
              How to Protect Yourself
            </h2>
            <ol
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                counterReset: "protection-counter",
              }}
            >
              {scam.protectionTips.map((tip, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    fontSize: 18,
                    lineHeight: 1.6,
                    color: "#1F2937",
                  }}
                >
                  <CheckCircle
                    size={22}
                    color="#059669"
                    strokeWidth={2.5}
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <span>
                    <strong style={{ color: "#065F46", marginRight: 6 }}>
                      {i + 1}.
                    </strong>
                    {tip}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What to Do If Targeted ── */}
        <section
          style={{ marginBottom: 24 }}
          aria-labelledby="section-what-to-do"
        >
          <div
            style={{
              backgroundColor: "#DBEAFE",
              borderRadius: 12,
              padding: "28px 32px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            <h2
              id="section-what-to-do"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#1E3A8A",
                marginTop: 0,
                marginBottom: 14,
              }}
            >
              What to Do If You&apos;ve Been Targeted
            </h2>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "#1F2937",
                marginTop: 0,
                marginBottom: 18,
              }}
            >
              {scam.whatToDo}
            </p>
            <Link
              href="/resources"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#1E3A8A",
                fontSize: 18,
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              <FileText size={18} aria-hidden="true" />
              View Resources &amp; Help Contacts
            </Link>
          </div>
        </section>

        {/* ── Example Messages (conditional) ── */}
        {scam.exampleMessages && scam.exampleMessages.length > 0 && (
          <section
            style={{ marginBottom: 24 }}
            aria-labelledby="section-examples"
          >
            <div
              style={{
                backgroundColor: "#F9FAFB",
                borderRadius: 12,
                padding: "28px 32px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                border: "1px solid #E5E7EB",
              }}
            >
              <h2
                id="section-examples"
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#111827",
                  marginTop: 0,
                  marginBottom: 8,
                }}
              >
                Example Messages
              </h2>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#DC2626",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginTop: 0,
                  marginBottom: 20,
                }}
              >
                EXAMPLE — Do not respond to messages like this:
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                {scam.exampleMessages.map((msg, i) => (
                  <blockquote
                    key={i}
                    style={{
                      margin: 0,
                      padding: "16px 20px",
                      borderLeft: "4px solid #9CA3AF",
                      backgroundColor: "#ffffff",
                      borderRadius: "0 8px 8px 0",
                      fontStyle: "italic",
                      fontSize: 18,
                      lineHeight: 1.7,
                      color: "#374151",
                    }}
                  >
                    {msg}
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Report CTA ── */}
        <section style={{ marginBottom: 40 }} aria-label="Report this scam">
          <div
            style={{
              backgroundColor: "#1E3A5F",
              borderRadius: 12,
              padding: "32px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(30,58,95,0.3)",
            }}
          >
            <p
              style={{
                fontSize: 20,
                color: "#E0EAFF",
                marginTop: 0,
                marginBottom: 20,
                lineHeight: 1.5,
              }}
            >
              Have you encountered this scam? Help protect your neighbors by
              reporting it.
            </p>
            <Link
              href="/report"
              style={{
                display: "inline-block",
                backgroundColor: "#ffffff",
                color: "#1E3A5F",
                fontSize: 20,
                fontWeight: 800,
                padding: "14px 36px",
                borderRadius: 9999,
                textDecoration: "none",
                letterSpacing: "0.02em",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              }}
            >
              Report This Scam
            </Link>
          </div>
        </section>

        {/* ── Related Scams ── */}
        {relatedScams.length > 0 && (
          <section aria-labelledby="section-related">
            <h2
              id="section-related"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#111827",
                marginTop: 0,
                marginBottom: 16,
              }}
            >
              Related Scams
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {relatedScams.map((related) => {
                const relatedMeta = getCategoryMeta(related.category);
                const RelatedIcon = relatedMeta.icon;
                return (
                  <Link
                    key={related.id}
                    href={`/scam/${related.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "#ffffff",
                      borderRadius: 10,
                      padding: "18px 24px",
                      textDecoration: "none",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                      border: "1px solid #E5E7EB",
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        minWidth: 0,
                      }}
                    >
                      <RelatedIcon
                        size={22}
                        color="#1E3A5F"
                        aria-hidden="true"
                        style={{ flexShrink: 0 }}
                      />
                      <span
                        style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: "#111827",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {related.title}
                      </span>
                    </div>
                    <RiskBadge riskLevel={related.riskLevel} />
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

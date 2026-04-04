import { Shield, AlertTriangle, Info } from "lucide-react";

interface RiskBadgeProps {
  riskLevel: "high" | "medium" | "low";
}

const RISK_CONFIG = {
  high: {
    backgroundColor: "#DC2626",
    color: "#ffffff",
    icon: Shield,
    label: "HIGH RISK",
  },
  medium: {
    backgroundColor: "#D97706",
    color: "#1a1a1a",
    icon: AlertTriangle,
    label: "MEDIUM RISK",
  },
  low: {
    backgroundColor: "#059669",
    color: "#1a1a1a",
    icon: Info,
    label: "LOW RISK",
  },
} as const;

export default function RiskBadge({ riskLevel }: RiskBadgeProps) {
  const config = RISK_CONFIG[riskLevel];
  const Icon = config.icon;

  return (
    <span
      role="img"
      aria-label={config.label}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        backgroundColor: config.backgroundColor,
        color: config.color,
        borderRadius: 9999,
        padding: "4px 12px",
        fontWeight: 700,
        fontSize: 14,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap",
        lineHeight: 1.4,
      }}
    >
      <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
      {config.label}
    </span>
  );
}

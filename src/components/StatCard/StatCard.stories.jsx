import React from "react";

export const StatCard = ({ label, value, sublabel, trend, trendLabel }) => {
  const trendColor = trend === "positive" ? "#00bc7d" : trend === "negative" ? "#ff2056" : "#94a3b8";
  const trendBg    = trend === "positive" ? "rgba(0,188,125,0.12)" : trend === "negative" ? "rgba(255,32,86,0.12)" : "transparent";

  return (
    <div style={{ background: "#1a1d27", border: "1px solid #1e2233", borderRadius: 8, padding: "16px 20px", minWidth: 160, fontFamily: "Inter, sans-serif" }}>
      <div style={{ fontSize: 10, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 700, color: "#f8fafc", lineHeight: 1.1, marginBottom: 6 }}>{value}</div>
      {trendLabel && (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 500, color: trendColor, background: trendBg, borderRadius: 999, padding: "2px 8px" }}>
          {trend === "positive" ? "↑" : trend === "negative" ? "↓" : ""} {trendLabel}
        </div>
      )}
      {sublabel && <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{sublabel}</div>}
    </div>
  );
};

export default {
  title: "Components/StatCard",
  component: StatCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Dashboard KPI card. Shows a primary metric with an optional trend indicator.

Used in the Dashboard header row for Collection Value, Invested, Profit/Loss, and Average Revaluation.

**Trend colors**
- **Positive** — green (\`--color-positive\`)
- **Negative** — red (\`--color-negative\`)
- **Neutral** — no color change
      `,
      },
    },
  },
};

export const CollectionValue = { args: { label: "Total Collection Value", value: "950 €",  trend: "positive", trendLabel: "144.4% vs. purchase" } };
export const Invested        = { args: { label: "Invested",               value: "389 €",  sublabel: "total purchase price" } };
export const ProfitPositive  = { args: { label: "Profit / Loss",          value: "+562 €", trend: "positive", trendLabel: "profit" } };
export const ProfitNegative  = { args: { label: "Profit / Loss",          value: "-120 €", trend: "negative", trendLabel: "loss" } };

export const DashboardRow = {
  name: "Dashboard Row",
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <StatCard label="Total Collection Value" value="950 €"  trend="positive" trendLabel="144.4% vs. purchase" />
      <StatCard label="Invested"               value="389 €"  sublabel="total purchase price" />
      <StatCard label="Profit / Loss"          value="+562 €" trend="positive" trendLabel="profit" />
      <StatCard label="Average Revaluation"    value="+31.5%" trend="positive" trendLabel="+31.5%" />
    </div>
  ),
};

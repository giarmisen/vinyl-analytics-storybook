import React from "react";

const styles = {
  positive: { background: "rgba(0,188,125,0.12)",  color: "#00bc7d", border: "1px solid #00d492" },
  negative: { background: "rgba(255,32,86,0.12)",  color: "#ff2056", border: "1px solid #ff637e" },
  warning:  { background: "rgba(245,158,11,0.12)", color: "#f59e0b", border: "1px solid #f59e0b" },
  info:     { background: "rgba(0,211,243,0.12)",  color: "#00d3f3", border: "1px solid #00d3f3" },
  brand:    { background: "rgba(139,92,246,0.15)", color: "#dab2ff", border: "1px solid #8b5cf6" },
  neutral:  { background: "#1e2233",               color: "#94a3b8", border: "1px solid #2a2d3e" },
};

export const Badge = ({ variant = "neutral", label, size = "md" }) => (
  <span style={{
    ...styles[variant],
    display: "inline-flex", alignItems: "center",
    borderRadius: 999,
    fontFamily: "Inter, sans-serif",
    fontWeight: 500,
    fontSize: size === "sm" ? 10 : 12,
    padding: size === "sm" ? "2px 6px" : "3px 10px",
    lineHeight: 1, whiteSpace: "nowrap",
  }}>
    {label}
  </span>
);

export default {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Communicates status, category, or a numeric value at a glance.

**When to use**
- Profit/Loss percentages in tables and rankings
- Record condition grades (NM, VG+, VG, G+, POOR)
- Filter tags and status labels

**When not to use**
- For actions — use Button instead
- For long text — badges should be 1–3 words max

**Accessibility**
Color is never the only indicator — the text label always carries the meaning.
      `,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["positive", "negative", "warning", "info", "brand", "neutral"] },
    size:    { control: "select", options: ["sm", "md"] },
  },
};

export const Positive = { args: { variant: "positive", label: "+636%" } };
export const Negative = { args: { variant: "negative", label: "-95%" } };
export const Warning  = { args: { variant: "warning",  label: "POOR" } };
export const Info     = { args: { variant: "info",     label: "COMING SOON" } };
export const Brand    = { args: { variant: "brand",    label: "Tracked" } };
export const Neutral  = { args: { variant: "neutral",  label: "NM" } };

export const AllVariants = {
  name: "All Variants",
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge variant="positive" label="+155%" />
      <Badge variant="negative" label="-80%" />
      <Badge variant="warning"  label="POOR" />
      <Badge variant="info"     label="VG+" />
      <Badge variant="brand"    label="Tracked" />
      <Badge variant="neutral"  label="NM" />
    </div>
  ),
};

export const RecordConditions = {
  name: "Record Conditions",
  render: () => (
    <div>
      <div style={{ fontSize: 11, color: "#64748b", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, fontFamily: "Inter, sans-serif" }}>Best → Worst</div>
      <div style={{ display: "flex", gap: 8 }}>
        <Badge variant="positive" label="NM" />
        <Badge variant="info"     label="VG+" />
        <Badge variant="neutral"  label="VG" />
        <Badge variant="warning"  label="G+" />
        <Badge variant="negative" label="POOR" />
      </div>
    </div>
  ),
  parameters: { docs: { description: { story: "5 condition grades. Color maps to value — green for best, red for worst." } } },
};

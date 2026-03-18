import React from "react";

// ── TOPBAR ──────────────────────────────────────────────
const Btn = ({ label, variant = "ghost" }) => {
  const s = {
    primary:   { background: "#8b5cf6", color: "#fff", border: "none" },
    secondary: { background: "#1a1d27", color: "#f8fafc", border: "1px solid #2a2d3e" },
    ghost:     { background: "transparent", color: "#94a3b8", border: "none" },
  }[variant];
  return (
    <button style={{ ...s, fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 500, padding: "5px 12px", height: 28, borderRadius: 6, cursor: "pointer" }}>{label}</button>
  );
};

export const Topbar = ({ title, actions = [] }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 48, padding: "0 24px", background: "#12121a", borderBottom: "1px solid #1e2233", fontFamily: "Inter, sans-serif" }}>
    <span style={{ fontSize: 14, fontWeight: 600, color: "#f8fafc" }}>{title}</span>
    {actions.length > 0 && (
      <div style={{ display: "flex", gap: 8 }}>
        {actions.map(a => <Btn key={a.label} {...a} />)}
      </div>
    )}
  </div>
);

export const TopbarDefault = {
  name: "Dashboard",
  render: () => <Topbar title="Dashboard" actions={[{ label: "Start Fresh", variant: "ghost" }, { label: "Use Sample Data", variant: "secondary" }, { label: "Refresh Market Prices", variant: "primary" }]} />,
};
TopbarDefault.storyName = "Dashboard";

export default {
  title: "Components/Topbar",
  component: Topbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `Page-level header. Shows the current section title and contextual actions. Height: 48px (\`--topbar-height\`).

**Button order**
Ghost → Secondary → Primary (left to right by increasing emphasis).
      `,
      },
    },
  },
};

export const Dashboard = { args: { title: "Dashboard",   actions: [{ label: "Start Fresh", variant: "ghost" }, { label: "Use Sample Data", variant: "secondary" }, { label: "Refresh Market Prices", variant: "primary" }] } };
export const Collection = { args: { title: "My Collection", actions: [{ label: "Start Fresh", variant: "ghost" }, { label: "Use Sample Data", variant: "secondary" }, { label: "Add Record", variant: "primary" }] } };
export const Minimal   = { args: { title: "Insights" } };

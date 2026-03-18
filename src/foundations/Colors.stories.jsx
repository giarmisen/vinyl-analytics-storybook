import React from "react";

const Swatch = ({ token, value, description }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 0", borderBottom: "1px solid #1e2233" }}>
    <div style={{ width: 44, height: 44, borderRadius: 6, background: value, border: "1px solid rgba(255,255,255,0.08)", flexShrink: 0 }} />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#dab2ff", marginBottom: 2 }}>{token}</div>
      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#64748b", marginBottom: 3 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#94a3b8" }}>{description}</div>
    </div>
  </div>
);

const Group = ({ title, items }) => (
  <div style={{ marginBottom: 36 }}>
    <h3 style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", marginBottom: 8 }}>{title}</h3>
    {items.map(i => <Swatch key={i.token} {...i} />)}
  </div>
);

export default { title: "Foundations/Colors" };

export const ColorPalette = {
  name: "Color Palette",
  render: () => (
    <div style={{ maxWidth: 600, fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "#f8fafc", marginBottom: 8 }}>Colors</h1>
      <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 40 }}>Always reference a token — never use raw hex values in code.</p>

      <Group title="Background" items={[
        { token: "--color-bg-base",     value: "#0a0a0f", description: "Deepest background layer" },
        { token: "--color-bg-surface",  value: "#0f0f14", description: "Main page background" },
        { token: "--color-bg-elevated", value: "#12121a", description: "Sidebar, elevated surfaces" },
        { token: "--color-bg-card",     value: "#1a1d27", description: "Cards, panels" },
        { token: "--color-bg-overlay",  value: "#1e2233", description: "Modals, dropdowns" },
        { token: "--color-bg-input",    value: "#12121a", description: "Input fields" },
      ]} />

      <Group title="Brand" items={[
        { token: "--color-brand",        value: "#8b5cf6", description: "Primary purple — buttons, focus rings, active states" },
        { token: "--color-brand-strong", value: "#7c3aed", description: "Hover and pressed states" },
        { token: "--color-brand-subtle", value: "#ad46ff", description: "Light accent" },
        { token: "--color-brand-muted",  value: "#dab2ff", description: "Text and tags on dark backgrounds" },
      ]} />

      <Group title="Data" items={[
        { token: "--color-positive",     value: "#00bc7d", description: "Profit, gain — primary green" },
        { token: "--color-positive-alt", value: "#00d492", description: "Chart accent green" },
        { token: "--color-negative",     value: "#ff2056", description: "Loss, danger — primary red" },
        { token: "--color-negative-alt", value: "#f43f5e", description: "Chart accent red" },
        { token: "--color-warning",      value: "#f59e0b", description: "Caution states" },
        { token: "--color-info",         value: "#00d3f3", description: "Info, cyan" },
        { token: "--color-teal",         value: "#14b8a6", description: "Teal data accent" },
      ]} />

      <Group title="Text" items={[
        { token: "--color-text-primary",   value: "#f8fafc", description: "Headings, primary content" },
        { token: "--color-text-secondary", value: "#94a3b8", description: "Labels, captions, supporting text" },
        { token: "--color-text-tertiary",  value: "#64748b", description: "Disabled states, placeholders" },
        { token: "--color-text-muted",     value: "#45556c", description: "Very subtle, decorative" },
      ]} />

      <Group title="Border" items={[
        { token: "--color-border-subtle",  value: "#1e2233", description: "Card edges, very subtle dividers" },
        { token: "--color-border-default", value: "#2a2d3e", description: "Input borders, standard dividers" },
        { token: "--color-border-strong",  value: "#3a3d52", description: "Emphasized dividers" },
        { token: "--color-border-focus",   value: "#8b5cf6", description: "Focus rings — always brand purple" },
      ]} />

      <Group title="Feedback" items={[
        { token: "--color-success",     value: "#00bc7d",              description: "Success states" },
        { token: "--color-success-bg",  value: "rgba(0,188,125,0.12)", description: "Success background" },
        { token: "--color-error",       value: "#ff2056",              description: "Error states" },
        { token: "--color-error-bg",    value: "rgba(255,32,86,0.12)", description: "Error background" },
        { token: "--color-warning-bg",  value: "rgba(245,158,11,0.12)",description: "Warning background" },
        { token: "--color-info-bg",     value: "rgba(0,211,243,0.12)", description: "Info background" },
      ]} />
    </div>
  ),
};

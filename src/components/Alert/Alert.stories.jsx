import React from "react";

const config = {
  success: { color: "#00bc7d", bg: "rgba(0,188,125,0.12)",  border: "#00d492", icon: "✓" },
  error:   { color: "#ff2056", bg: "rgba(255,32,86,0.12)",  border: "#ff637e", icon: "✕" },
  warning: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", border: "#f59e0b", icon: "⚠" },
  info:    { color: "#00d3f3", bg: "rgba(0,211,243,0.12)",  border: "#00d3f3", icon: "ℹ" },
};

export const Alert = ({ variant = "info", title, message }) => {
  const { color, bg, border, icon } = config[variant];
  return (
    <div style={{ display: "flex", gap: 12, background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "12px 16px", fontFamily: "Inter, sans-serif" }}>
      <span style={{ color, fontSize: 14, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div>
        {title && <div style={{ fontSize: 14, fontWeight: 500, color: "#f8fafc", marginBottom: 2 }}>{title}</div>}
        <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{message}</div>
      </div>
    </div>
  );
};

export default {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Feedback messages for import results, API errors, and system status.

Uses semantic data colors consistently with Badge and StatCard.

**When to use**
- Import success or failure
- API connection errors
- System status messages

**When not to use**
- For persistent status — use Badge instead
- For inline field errors — use Input error state instead
      `,
      },
    },
  },
  argTypes: { variant: { control: "select", options: ["success", "error", "warning", "info"] } },
};

export const Success = { args: { variant: "success", title: "Import successful", message: "1 record imported from Discogs." } };
export const Error   = { args: { variant: "error",   title: "Connection failed",  message: "Could not reach the Discogs API. Check your connection and try again." } };
export const Warning = { args: { variant: "warning", title: "Duplicate detected", message: "This record already exists in your collection." } };
export const Info    = { args: { variant: "info",    message: "Chrome Extension — coming soon. Import records directly from Discogs while browsing." } };

import React from "react";

const SpacingRow = ({ token, value, px }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 0", borderBottom: "1px solid #1e2233" }}>
    <div style={{ width: 130, fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#dab2ff" }}>{token}</div>
    <div style={{ width: 40, fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#64748b" }}>{value}</div>
    <div style={{ height: 12, background: "#8b5cf6", borderRadius: 2, opacity: 0.7, width: px * 2 }} />
  </div>
);

export default { title: "Foundations/Spacing" };

export const SpacingScale = {
  name: "Spacing Scale",
  render: () => (
    <div style={{ maxWidth: 600, fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "#f8fafc", marginBottom: 8 }}>Spacing</h1>
      <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 40 }}>4px base unit. All values are multiples of 4. Use <code style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#dab2ff", background: "#1a1d27", padding: "2px 6px", borderRadius: 3 }}>--space-N</code> tokens for all padding, margin, and gap.</p>

      <h3 style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", marginBottom: 8 }}>Scale</h3>
      <SpacingRow token="--space-1"  value="4px"  px={4} />
      <SpacingRow token="--space-2"  value="8px"  px={8} />
      <SpacingRow token="--space-3"  value="12px" px={12} />
      <SpacingRow token="--space-4"  value="16px" px={16} />
      <SpacingRow token="--space-5"  value="20px" px={20} />
      <SpacingRow token="--space-6"  value="24px" px={24} />
      <SpacingRow token="--space-8"  value="32px" px={32} />
      <SpacingRow token="--space-10" value="40px" px={40} />
      <SpacingRow token="--space-12" value="48px" px={48} />
      <SpacingRow token="--space-16" value="64px" px={64} />

      <div style={{ marginTop: 48 }}>
        <h3 style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", marginBottom: 20 }}>Border Radius</h3>
        <div style={{ display: "flex", gap: 32, alignItems: "flex-end" }}>
          {[
            { token: "--radius-sm",   value: "4px",   size: 32 },
            { token: "--radius-md",   value: "6px",   size: 48 },
            { token: "--radius-lg",   value: "8px",   size: 56 },
            { token: "--radius-xl",   value: "12px",  size: 64 },
            { token: "--radius-full", value: "999px", size: 48 },
          ].map(({ token, value, size }) => (
            <div key={token} style={{ textAlign: "center" }}>
              <div style={{ width: size, height: size, background: "#1a1d27", border: "1px solid #2a2d3e", borderRadius: value, marginBottom: 10 }} />
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#dab2ff", marginBottom: 2 }}>{token.replace("--radius-", "")}</div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "#64748b" }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

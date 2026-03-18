import React from "react";

const TypeRow = ({ token, size, weight, usage, sample }) => (
  <div style={{ padding: "18px 0", borderBottom: "1px solid #1e2233", display: "grid", gridTemplateColumns: "180px 1fr", gap: 24, alignItems: "center" }}>
    <div>
      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#dab2ff", marginBottom: 4 }}>{token}</div>
      <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#64748b" }}>{size} · w{weight}</div>
      <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{usage}</div>
    </div>
    <div style={{ fontSize: size, fontWeight: weight, color: "#f8fafc", lineHeight: 1.2, fontFamily: "Inter, sans-serif" }}>{sample}</div>
  </div>
);

export default { title: "Foundations/Typography" };

export const TypeScale = {
  name: "Type Scale",
  render: () => (
    <div style={{ maxWidth: 800, fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "#f8fafc", marginBottom: 8 }}>Typography</h1>
      <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 40 }}>
        <strong style={{ color: "#f8fafc" }}>Inter</strong> for UI · <strong style={{ color: "#f8fafc" }}>JetBrains Mono</strong> for code and data values.
      </p>

      <h3 style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", marginBottom: 8 }}>Scale</h3>

      <TypeRow token="--size-display" size="30px" weight={700} usage="KPI values, hero numbers"       sample="950 €" />
      <TypeRow token="--size-h1"      size="24px" weight={700} usage="Page titles"                    sample="My Collection" />
      <TypeRow token="--size-h2"      size="20px" weight={600} usage="Section headings"               sample="Genre Distribution" />
      <TypeRow token="--size-h3"      size="16px" weight={600} usage="Card titles"                    sample="Top Revaluation by Genre" />
      <TypeRow token="--size-h4"      size="14px" weight={500} usage="Topbar, sub-headings"           sample="Dashboard" />
      <TypeRow token="--size-body"    size="14px" weight={400} usage="Default body text"              sample="Import records by pasting Discogs release links." />
      <TypeRow token="--size-label"   size="12px" weight={500} usage="Labels, column headers"         sample="TOTAL COLLECTION VALUE" />
      <TypeRow token="--size-caption" size="11px" weight={400} usage="Captions, metadata"             sample="13/07/2024 · Spain · LP" />
      <TypeRow token="--size-micro"   size="10px" weight={500} usage="Badges, tags"                   sample="NM · VG+ · COMING SOON" />

      <div style={{ marginTop: 48 }}>
        <h3 style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", marginBottom: 16 }}>Monospace — JetBrains Mono</h3>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#dab2ff", padding: "16px 20px", background: "#1a1d27", borderRadius: 6, border: "1px solid #2a2d3e", lineHeight: 1.8 }}>
          <div>--color-brand: #8b5cf6;</div>
          <div>--size-display: 30px;</div>
          <div>--font-family: 'Inter', system-ui;</div>
        </div>
        <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>Used for token names, code snippets, and numeric values in tables.</div>
      </div>
    </div>
  ),
};

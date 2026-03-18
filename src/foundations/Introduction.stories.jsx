import React from "react";

export default { title: "Overview/Introduction" };

export const Introduction = {
  name: "Introduction",
  render: () => (
    <div style={{ maxWidth: 640, fontFamily: "Inter, sans-serif", color: "#f8fafc", padding: "8px 0" }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8b5cf6", marginBottom: 12 }}>Design System</div>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, lineHeight: 1.1 }}>Vinyl Analytics</h1>
      <p style={{ color: "#94a3b8", fontSize: 15, marginBottom: 40, lineHeight: 1.6 }}>Version 1.0 · Dark theme · React + Vite</p>

      <hr style={{ border: "none", borderTop: "1px solid #1e2233", marginBottom: 40 }} />

      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>What's inside</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 40, background: "#1e2233", borderRadius: 8, overflow: "hidden" }}>
        {[
          { label: "Foundations", desc: "Color palette, typography scale, spacing system. The building blocks of every component." },
          { label: "Components", desc: "10 interactive UI components with usage guidelines, anatomy, and props table." },
          { label: "Tokens", desc: "CSS custom properties and DTCG JSON — import directly into Figma via Tokens Studio." },
        ].map(({ label, desc }) => (
          <div key={label} style={{ background: "#12121a", padding: "16px 20px", display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#dab2ff" }}>{label}</div>
            <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{desc}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Token rule</h2>
      <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 12, lineHeight: 1.6 }}>All components use CSS custom properties from <code style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#dab2ff", background: "#1a1d27", padding: "2px 6px", borderRadius: 3 }}>tokens.css</code>. Never use raw hex values.</p>
      <div style={{ background: "#1a1d27", border: "1px solid #2a2d3e", borderRadius: 6, padding: "16px 20px", fontFamily: "JetBrains Mono, monospace", fontSize: 13, lineHeight: 1.8 }}>
        <div><span style={{ color: "#00bc7d" }}>/* ✓ correct */</span></div>
        <div><span style={{ color: "#dab2ff" }}>color</span><span style={{ color: "#94a3b8" }}>: </span><span style={{ color: "#f8fafc" }}>var(--color-text-primary)</span><span style={{ color: "#94a3b8" }}>;</span></div>
        <div style={{ marginTop: 8 }}><span style={{ color: "#ff2056" }}>/* ✗ never */</span></div>
        <div><span style={{ color: "#dab2ff" }}>color</span><span style={{ color: "#94a3b8" }}>: </span><span style={{ color: "#f8fafc" }}>#f8fafc</span><span style={{ color: "#94a3b8" }}>;</span></div>
      </div>
    </div>
  ),
};

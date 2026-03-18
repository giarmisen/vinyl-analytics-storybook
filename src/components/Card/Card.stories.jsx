import React from "react";

export const Card = ({ title, subtitle, children, padding = "md" }) => {
  const pad = { sm: "12px 16px", md: "16px 20px", lg: "24px" }[padding];
  return (
    <div style={{ background: "#1a1d27", border: "1px solid #1e2233", borderRadius: 8, padding: pad, fontFamily: "Inter, sans-serif" }}>
      {(title || subtitle) && (
        <div style={{ marginBottom: children ? 16 : 0 }}>
          {title && <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: subtitle ? 4 : 0 }}>{title}</div>}
          {subtitle && <div style={{ fontSize: 11, color: "#64748b" }}>{subtitle}</div>}
        </div>
      )}
      {children}
    </div>
  );
};

export default {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Container for dashboard sections — charts, rankings, and insight cards.

**When to use**
- Grouping related content visually
- Charts and data visualizations
- Insight summaries (Insights page)

**When not to use**
- For interactive actions — use a Button group instead
- For single values — use StatCard instead
      `,
      },
    },
  },
};

export const Default = {
  args: {
    title: "Genre Distribution",
    subtitle: "8 genres",
    children: <div style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", fontSize: 13 }}>Chart placeholder</div>,
  },
};

export const InsightCard = {
  name: "Insight Card",
  render: () => (
    <Card padding="md">
      <div style={{ fontSize: 24, marginBottom: 12 }}>📈</div>
      <div style={{ fontSize: 14, fontWeight: 500, color: "#f8fafc", marginBottom: 8 }}>What has been your best investment?</div>
      <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>
        <strong style={{ color: "#dab2ff" }}>¡Pelea!</strong> has revalued <strong style={{ color: "#00bc7d" }}>+35%</strong>, from 0€ to 8.82€.
      </div>
    </Card>
  ),
};

export const InsightGrid = {
  name: "Insight Grid",
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      {[
        { icon: "📈", q: "What has been your best investment?",     a: "¡Pelea! revalued +35%, from 0€ to 8.82€." },
        { icon: "💵", q: "What is your most valuable record?",      a: "Depresión Sonora — current value 139.41€." },
        { icon: "🎵", q: "Which genre do you track the most?",      a: "2 records of Indie Pop tracked." },
        { icon: "🏅", q: "Which format has the highest avg value?", a: "EP 12\" — average value 139.41€." },
      ].map(({ icon, q, a }) => (
        <Card key={q} padding="md">
          <div style={{ fontSize: 20, marginBottom: 8 }}>{icon}</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#f8fafc", marginBottom: 6 }}>{q}</div>
          <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>{a}</div>
        </Card>
      ))}
    </div>
  ),
};

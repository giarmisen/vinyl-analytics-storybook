import React, { useState } from "react";

export const Nav = ({ items = [], activeId: initActive, appName = "Vinyl Analytics", appSub = "PORTFOLIO", stats = [], onSelect }) => {
  const [active, setActive] = useState(initActive ?? items[0]?.id);
  const handle = id => { setActive(id); onSelect?.(id); };

  return (
    <nav style={{ width: 160, height: "100vh", background: "#12121a", borderRight: "1px solid #1e2233", display: "flex", flexDirection: "column", padding: "16px 0", fontFamily: "Inter, sans-serif" }}>
      <div style={{ padding: "0 16px", marginBottom: 24 }}>
        <div style={{ width: 32, height: 32, background: "#8b5cf6", borderRadius: 6, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff" }}>V</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#f8fafc" }}>{appName}</div>
        <div style={{ fontSize: 10, color: "#64748b", letterSpacing: "0.1em" }}>{appSub}</div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "0 8px" }}>
        {items.map(item => {
          const isActive = item.id === active;
          return (
            <button key={item.id} onClick={() => handle(item.id)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
              borderRadius: 6, border: "none", cursor: "pointer", textAlign: "left", width: "100%",
              fontFamily: "Inter, sans-serif", fontSize: 14,
              fontWeight: isActive ? 500 : 400,
              color: isActive ? "#f8fafc" : "#94a3b8",
              background: isActive ? "#1a1d27" : "transparent",
              transition: "all 200ms",
            }}>
              {item.icon && <span style={{ color: isActive ? "#8b5cf6" : "#64748b", fontSize: 14 }}>{item.icon}</span>}
              {item.label}
            </button>
          );
        })}
      </div>

      {stats.length > 0 && (
        <div style={{ padding: "16px", borderTop: "1px solid #1e2233" }}>
          {stats.map(s => (
            <div key={s.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: "#64748b" }}>{s.label}</span>
              <span style={{ fontSize: 11, color: "#8b5cf6", fontWeight: 500 }}>{s.value}</span>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

const items = [
  { id: "dashboard",  label: "Dashboard",  icon: "⊞" },
  { id: "collection", label: "Collection", icon: "◫" },
  { id: "insights",   label: "Insights",   icon: "⬡" },
  { id: "import",     label: "Import",     icon: "↓" },
];
const stats = [{ label: "Records", value: 27 }, { label: "Tracked", value: 10 }, { label: "Genres", value: 27 }];

export default {
  title: "Components/Nav",
  component: Nav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `Fixed sidebar navigation. Width controlled by \`--sidebar-width\` (160px).

**Active state**
- Background: \`--color-bg-card\`
- Icon: \`--color-brand\`
- Label weight: 500

**Stats footer**
Shows live collection summary at the bottom of the sidebar.
      `,
      },
    },
  },
};

export const Dashboard  = { args: { items, activeId: "dashboard",  stats } };
export const Collection = { args: { items, activeId: "collection", stats } };
export const Insights   = { args: { items, activeId: "insights",   stats } };

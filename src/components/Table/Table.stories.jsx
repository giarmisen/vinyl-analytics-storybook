import React, { useState } from "react";

const Badge = ({ variant = "neutral", label }) => {
  const s = {
    positive: { background: "rgba(0,188,125,0.12)", color: "#00bc7d", border: "1px solid #00d492" },
    negative: { background: "rgba(255,32,86,0.12)", color: "#ff2056", border: "1px solid #ff637e" },
    neutral:  { background: "#1e2233", color: "#94a3b8", border: "1px solid #2a2d3e" },
    info:     { background: "rgba(0,211,243,0.12)", color: "#00d3f3", border: "1px solid #00d3f3" },
    warning:  { background: "rgba(245,158,11,0.12)", color: "#f59e0b", border: "1px solid #f59e0b" },
  }[variant] || { background: "#1e2233", color: "#94a3b8", border: "1px solid #2a2d3e" };
  return <span style={{ ...s, fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 500, padding: "2px 6px", borderRadius: 999, whiteSpace: "nowrap" }}>{label}</span>;
};

export const Table = ({ columns = [], rows = [], selectable = false }) => {
  const [selected, setSelected] = useState(new Set());
  const toggle = id => setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div style={{ background: "#1a1d27", border: "1px solid #1e2233", borderRadius: 8, overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #2a2d3e" }}>
            {selectable && <th style={{ width: 40, padding: "8px 12px" }} />}
            {columns.map(col => (
              <th key={col.key} style={{ padding: "8px 12px", textAlign: col.align || "left", fontSize: 10, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const isSel = selected.has(row.id);
            return (
              <tr key={row.id} onClick={() => selectable && toggle(row.id)} style={{ borderBottom: i < rows.length - 1 ? "1px solid #1e2233" : "none", background: isSel ? "rgba(139,92,246,0.08)" : "transparent", cursor: selectable ? "pointer" : "default" }}>
                {selectable && (
                  <td style={{ padding: "8px 12px", textAlign: "center" }}>
                    <div style={{ width: 16, height: 16, border: `1px solid ${isSel ? "#8b5cf6" : "#2a2d3e"}`, borderRadius: 3, background: isSel ? "#8b5cf6" : "transparent", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      {isSel && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                    </div>
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key} style={{ padding: "8px 12px", fontSize: 13, color: "#f8fafc", textAlign: col.align || "left" }}>
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const records = [
  { id: 1, artist: "Depresión Sonora", album: "Depresión Sonora", year: 2020, genre: "Post-Punk", format: "EP 12\"", country: "Spain",   condition: "NM",  purchase: "25.00€", current: "139.41€", profit: "+636%" },
  { id: 2, artist: "Neul",             album: "Neul",             year: null, genre: "Krautrock", format: "LP",     country: "Germany", condition: "NM",  purchase: "22.90€", current: "114.71€", profit: "+155%" },
  { id: 3, artist: "Christina R.",     album: "Los Versos Sáficos",year: 2024, genre: "Indie Pop", format: "LP",    country: "Spain",   condition: "VG+", purchase: "0.00€",  current: "41.80€",  profit: "+55%" },
  { id: 4, artist: "Pic-Nic",          album: "Callate Niña",     year: 1967, genre: "Ballad",    format: "EP",    country: "Spain",   condition: "VG",  purchase: "0.20€",  current: "0.13€",   profit: "-95%" },
  { id: 5, artist: "Slowdive",         album: "Slowdive",         year: 2017, genre: "Shoegaze",  format: "LP",    country: "USA",     condition: "NM",  purchase: "27.00€", current: "27.00€",  profit: "+0%" },
];

const condVariant = c => ({ NM: "positive", "VG+": "info", VG: "neutral", "G+": "warning", POOR: "negative" }[c] || "neutral");
const profVariant = p => p.startsWith("+") && p !== "+0%" ? "positive" : p.startsWith("-") ? "negative" : "neutral";

const columns = [
  { key: "artist",    label: "Artist",   width: "18%" },
  { key: "album",     label: "Album",    width: "20%" },
  { key: "year",      label: "Year",     width: "6%",  align: "center" },
  { key: "genre",     label: "Genre",    width: "12%" },
  { key: "format",    label: "Format",   width: "7%",  align: "center" },
  { key: "country",   label: "Country",  width: "9%" },
  { key: "condition", label: "Cond.",    width: "7%",  align: "center", render: v => <Badge variant={condVariant(v)} label={v} /> },
  { key: "purchase",  label: "Purchase", width: "8%",  align: "right" },
  { key: "current",   label: "Current",  width: "8%",  align: "right" },
  { key: "profit",    label: "Profit",   width: "8%",  align: "right", render: v => <Badge variant={profVariant(v)} label={v} /> },
];

export default {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Data table for the Collection view. Supports row selection and custom cell renderers.

**Features**
- Sortable columns (coming soon)
- Row selection with checkbox
- Custom cell renderers — Badge for condition and profit
- Hover state using \`--color-bg-overlay\`

**When to use**
- Displaying tabular collection data
- Any list with more than 3 columns
      `,
      },
    },
  },
};

export const Default    = { render: () => <Table columns={columns} rows={records} /> };
export const Selectable = { render: () => <Table columns={columns} rows={records} selectable /> };
export const FewRows    = { render: () => <Table columns={columns} rows={records.slice(0, 3)} /> };

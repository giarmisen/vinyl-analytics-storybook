import React, { useState, useRef, useEffect } from "react";

export const Dropdown = ({ label, options = [], value: init = "", placeholder = "Select...", disabled = false, onChange }) => {
  const [value, setValue] = useState(init);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = options.find(o => o.value === value);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", fontFamily: "Inter, sans-serif" }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "#94a3b8", marginBottom: 4 }}>{label}</label>}
      <button onClick={() => !disabled && setOpen(o => !o)} disabled={disabled} style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "8px 12px", height: 36, width: "100%",
        background: "#12121a", border: `1px solid ${open ? "#8b5cf6" : "#2a2d3e"}`,
        borderRadius: 6, color: selected ? "#f8fafc" : "#64748b",
        fontSize: 14, fontFamily: "Inter, sans-serif", cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: open ? "0 0 0 3px rgba(139,92,246,0.15)" : "none",
        opacity: disabled ? 0.5 : 1,
      }}>
        <span>{selected ? selected.label : placeholder}</span>
        <span style={{ color: "#64748b", fontSize: 10, transform: open ? "rotate(180deg)" : "none", transition: "transform 200ms" }}>▼</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, zIndex: 100, background: "#1e2233", border: "1px solid #2a2d3e", borderRadius: 6, boxShadow: "0 4px 12px rgba(0,0,0,0.5)", overflow: "hidden" }}>
          {options.map(opt => (
            <button key={opt.value} onClick={() => { setValue(opt.value); setOpen(false); onChange?.(opt.value); }} style={{
              display: "block", width: "100%", textAlign: "left", padding: "8px 12px",
              fontFamily: "Inter, sans-serif", fontSize: 14,
              color: opt.value === value ? "#dab2ff" : "#f8fafc",
              background: opt.value === value ? "rgba(139,92,246,0.1)" : "transparent",
              border: "none", cursor: "pointer",
            }}>
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const conditions = [
  { value: "NM",   label: "NM — Near Mint" },
  { value: "VG+",  label: "VG+ — Very Good Plus" },
  { value: "VG",   label: "VG — Very Good" },
  { value: "G+",   label: "G+ — Good Plus" },
  { value: "POOR", label: "POOR" },
];
const genres = [
  { value: "indie-pop",  label: "Indie Pop" },
  { value: "post-punk",  label: "Post-Punk" },
  { value: "shoegaze",   label: "Shoegaze" },
  { value: "krautrock",  label: "Krautrock" },
];

export default {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Select dropdown. Used for Genres, Conditions, Formats, Editions filters in Collection, and Disc/Cover condition in Import.

**States**
- **Closed** — shows selected value or placeholder
- **Open** — dropdown list with active item highlighted in brand purple
- **Disabled** — reduced opacity, no interaction
      `,
      },
    },
  },
};

export const Default   = { args: { label: "Disc Condition", options: conditions, placeholder: "Select condition..." } };
export const WithValue = { args: { label: "Disc Condition", options: conditions, value: "VG+" } };
export const Disabled  = { args: { label: "Format", options: genres, value: "indie-pop", disabled: true } };

export const FilterRow = {
  name: "Filter Row",
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <div style={{ width: 140 }}><Dropdown options={genres}      placeholder="Genres" /></div>
      <div style={{ width: 160 }}><Dropdown options={conditions}  placeholder="Conditions" /></div>
    </div>
  ),
};

import React, { useState } from "react";

export const Input = ({ label, placeholder = "", value: init = "", type = "text", state = "default", errorMessage, onChange }) => {
  const [value, setValue] = useState(init);
  const [focused, setFocused] = useState(false);
  const isError = state === "error", isDisabled = state === "disabled";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%", fontFamily: "Inter, sans-serif" }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: isDisabled ? "#64748b" : "#94a3b8" }}>{label}</label>}
      <input
        type={type} value={value} placeholder={placeholder} disabled={isDisabled}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onChange={e => { setValue(e.target.value); onChange?.(e.target.value); }}
        style={{
          fontFamily: "Inter, sans-serif", fontSize: 14,
          color: isDisabled ? "#64748b" : "#f8fafc",
          background: isDisabled ? "#12121a" : "#12121a",
          border: `1px solid ${isError ? "#ff2056" : focused ? "#8b5cf6" : "#2a2d3e"}`,
          borderRadius: 6, padding: "8px 12px", height: 36, outline: "none", width: "100%",
          boxShadow: focused && !isError ? "0 0 0 3px rgba(139,92,246,0.15)" : "none",
          transition: "border-color 200ms, box-shadow 200ms",
          cursor: isDisabled ? "not-allowed" : "text",
          opacity: isDisabled ? 0.6 : 1,
        }}
      />
      {isError && errorMessage && <span style={{ fontSize: 12, color: "#ff2056" }}>{errorMessage}</span>}
    </div>
  );
};

export default {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Text input field. Used in Import (Discogs URL, price, date) and Collection search.

**States**
- **Default** — idle, border \`--color-border-default\`
- **Focus** — purple border + glow using \`--color-border-focus\`
- **Error** — red border + error message below
- **Disabled** — reduced opacity, no interaction
      `,
      },
    },
  },
  argTypes: { state: { control: "select", options: ["default", "focus", "error", "disabled"] } },
};

export const Default    = { args: { label: "Discogs Link", placeholder: "https://www.discogs.com/release/..." } };
export const WithValue  = { args: { label: "Price (€)", type: "number", value: "41.25" } };
export const Error      = { args: { label: "Discogs Link", state: "error", errorMessage: "Invalid Discogs URL" } };
export const Disabled   = { args: { label: "Purchase Date", value: "13/07/2024", state: "disabled" } };
export const Search     = { args: { placeholder: "Search artist, album, genre..." } };

export const ImportRow = {
  name: "Import Row",
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
      <div style={{ flex: 3 }}><Input label="Discogs Link" placeholder="https://www.discogs.com/release/..." /></div>
      <div style={{ flex: 1 }}><Input label="Price (€)" type="number" placeholder="0.00" /></div>
      <div style={{ flex: 1 }}><Input label="Purchase Date" type="date" /></div>
    </div>
  ),
};

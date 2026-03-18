import React from "react";
import { Button } from "./Button";

export default {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Primary action element. Initiates actions, submits data, or triggers navigation.

**When to use**
- To trigger a primary action (Import, Refresh, Submit)
- To offer a secondary option that doesn't require immediate attention
- For destructive actions with clear visual warning

**When not to use**
- For navigation between pages — use a link instead
- As a label or status indicator — use Badge instead

**Anatomy**
- **Primary** — one per screen, most important action
- **Secondary** — supporting actions
- **Ghost** — low emphasis, used alongside Primary
- **Danger** — destructive actions (Clear, Delete)

**Accessibility**
- Always has a visible focus ring using \`--color-border-focus\`
- Disabled state reduces opacity — never the only indicator
      `,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost", "danger"] },
    size:    { control: "select", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
};

export const Primary    = { args: { variant: "primary",   size: "md", label: "Refresh Market Prices" } };
export const Secondary  = { args: { variant: "secondary", size: "md", label: "Use Sample Data" } };
export const Ghost      = { args: { variant: "ghost",     size: "md", label: "Start Fresh" } };
export const Danger     = { args: { variant: "danger",    size: "md", label: "Clear Collection" } };
export const Disabled   = { args: { variant: "primary",   size: "md", label: "Unavailable", disabled: true } };

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button variant="primary" size="sm" label="Small" />
      <Button variant="primary" size="md" label="Medium" />
      <Button variant="primary" size="lg" label="Large" />
    </div>
  ),
};

export const AllVariants = {
  name: "All Variants",
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <Button variant="primary"   size="md" label="Primary" />
      <Button variant="secondary" size="md" label="Secondary" />
      <Button variant="ghost"     size="md" label="Ghost" />
      <Button variant="danger"    size="md" label="Danger" />
    </div>
  ),
};

export const TopbarGroup = {
  name: "Topbar — Button Group",
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button variant="ghost"     size="sm" label="Start Fresh" />
      <Button variant="secondary" size="sm" label="Use Sample Data" />
      <Button variant="primary"   size="sm" label="Refresh Market Prices" />
    </div>
  ),
  parameters: { docs: { description: { story: "Ghost → Secondary → Primary, left to right by increasing emphasis." } } },
};

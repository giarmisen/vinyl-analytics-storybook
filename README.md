# Vinyl Analytics — Design System

Storybook 7 · React + Vite · Dark theme

## Setup

```bash
npm install
npm run storybook
```

Opens at http://localhost:6006

## Structure

```
src/
  tokens/
    tokens.css     ← CSS custom properties (imported globally)
    tokens.json    ← DTCG format (for Tokens Studio in Figma)
  foundations/
    Introduction.stories.jsx
    Colors.stories.jsx
    Typography.stories.jsx
    Spacing.stories.jsx
  components/
    Alert/
    Badge/
    Button/
    Card/
    Dropdown/
    Input/
    Nav/
    StatCard/
    Table/
    Topbar/
```

## Token rule

Always use CSS custom properties — never raw hex values.

```css
/* ✓ */ color: var(--color-text-primary);
/* ✗ */ color: #f8fafc;
```

## Adding components with Cursor

> "Create a new component [Name] in src/components/[Name]/[Name].stories.jsx.
> Use only CSS custom properties from src/tokens/tokens.css.
> Add: component description with When to use / When not to use,
> individual variant stories, and an AllVariants combined story."

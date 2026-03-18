import "../src/tokens/tokens.css";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    backgrounds: {
      default: "dark",
      values: [
        { name: "dark",    value: "#0f0f14" },
        { name: "card",    value: "#1a1d27" },
        { name: "sidebar", value: "#12121a" },
        { name: "white",   value: "#ffffff" },
      ],
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Overview",
          "Foundations",
          ["Colors", "Typography", "Spacing"],
          "Components",
          ["Button", "Badge", "Input", "Dropdown", "Alert", "Card", "StatCard", "Table", "Nav", "Topbar"],
        ],
      },
    },
  },
};

export default preview;

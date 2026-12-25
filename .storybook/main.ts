import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  stories: [
    // Документация компонентов (Usage.mdx). Заголовок строится от папки src/ui:
    // data-display/UiBadge/Usage — и попадает в сайдбаре к историям компонента
    { directory: "../src/ui", files: "**/*.mdx" },
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../docs/**/*.mdx",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/react-vite",
}
export default config

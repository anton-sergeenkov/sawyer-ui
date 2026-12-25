import type { Preview } from "@storybook/react-vite"

import UiProvider from "../src/provider/UiProvider"
import StoryLink from "./StoryLink"

// Глобальные стили, стили Mantine и токены ui-kit. В приложении они подключаются
// одной строкой: import "sawyer-ui/styles.css"
import "../src/styles/mantine.css"
import "../src/styles/tokens.css"
import "../src/styles/globals.css"
// Шрифт — на <html>, как в приложении. Его наследует и содержимое порталов:
// выпадающие меню, модальные окна
import "./fonts.css"

const preview: Preview = {
  // Компоненты построены на Mantine: каждая история — внутри провайдера,
  // как приложение внутри UiProvider. Текущий путь для активного пункта меню
  // задаётся параметром истории: parameters: { pathname: "/contacts" }
  decorators: [
    (Story, context) => (
      <UiProvider
        linkComponent={StoryLink}
        pathname={context.parameters.pathname}
      >
        <Story />
      </UiProvider>
    ),
  ],

  parameters: {
    // Порядок секций в сайдбаре. На месте "*" — все неперечисленные,
    // в порядке папок. Регистр важен: страницы Usage получают заголовок
    // от папки (navigation), истории — из title (Navigation)
    options: {
      storySort: {
        order: [
          // Navigation
          "navigation",
          "Navigation",

          // Data Display
          "data-display",
          "Data Display",

          // Feedback
          "feedback",
          "Feedback",

          // Form
          "form",
          "Form",

          // Layout
          "layout",
          "Layout",

          // Cards
          "cards",
          "Cards",

          // Profile
          "profile",
          "Profile",

          // QR
          "qr",
          "QR",

          "*",
          "docs",
        ],
      },
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
}

export default preview

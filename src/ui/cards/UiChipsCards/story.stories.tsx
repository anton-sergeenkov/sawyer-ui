import type { Meta, StoryObj } from "@storybook/react-vite"
import { Browser, HardDrives, Kanban, Sparkle } from "@phosphor-icons/react"

import UiChipsCards from "./UiChipsCards"

const meta: Meta<typeof UiChipsCards> = {
  title: "Cards/UiChipsCards",
  component: UiChipsCards,
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: false,
    },
  },
  args: {
    data: [
      {
        title: "Frontend",
        icon: <Browser />,
        items: ["React.js", "Vue.js", "Svelte", "Next.js", "TypeScript"],
      },
      {
        title: "Backend",
        icon: <HardDrives />,
        items: ["Node.js"],
      },
      {
        title: "AI & Tools",
        icon: <Sparkle />,
        items: [
          "Claude Code",
          "Cursor",
          "Codex",
          "Copilot",
          "Git",
          "Vite",
          "Cypress",
          "Jira",
        ],
      },
      {
        title: "Methodology",
        icon: <Kanban />,
        items: ["Agile", "Scrum", "Kanban", "Gitflow Workflow", "FSD"],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiChipsCards>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutIcons: Story = {
  args: {
    data: [
      { title: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
      { title: "Testing", items: ["Vitest", "Cypress", "Playwright"] },
      { title: "Design", items: ["Figma"] },
      { title: "Infrastructure", items: ["Docker", "GitHub Actions"] },
    ],
  },
}

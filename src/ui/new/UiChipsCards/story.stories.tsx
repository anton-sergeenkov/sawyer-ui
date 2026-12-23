import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Browser, HardDrives, Kanban, Sparkle } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiChipsCards from "./UiChipsCards"

const meta: Meta<typeof UiChipsCards> = {
  title: "New/UiChipsCards",
  component: UiChipsCards,
  tags: ["autodocs"],
  argTypes: {
    list: {
      control: false,
    },
  },
  args: {
    list: [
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
      <div
        className={roboto.className}
        style={{ backgroundColor: "#fff", padding: "20px" }}
      >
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
    list: [
      { title: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
      { title: "Testing", items: ["Vitest", "Cypress", "Playwright"] },
      { title: "Design", items: ["Figma"] },
      { title: "Infrastructure", items: ["Docker", "GitHub Actions"] },
    ],
  },
}

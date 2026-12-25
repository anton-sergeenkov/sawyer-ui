import type { Meta, StoryObj } from "@storybook/react-vite"

import UiProfileCard from "./UiProfileCard"

import avatar from "../../../../resources/img/avatar-ai.jpg"
import coverInstagram from "../../../../resources/img/social/instagram.svg"
import coverLinkedin from "../../../../resources/img/social/linkedin.svg"
import coverTelegram from "../../../../resources/img/social/telegram.svg"

const stack = [
  {
    title: "Frontend",
    items: ["React.js", "Vue.js", "Svelte", "Next.js", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["Node.js"],
  },
  {
    title: "AI & Tools",
    items: ["Claude Code", "Cursor", "Codex", "Copilot", "Git", "Vite"],
  },
  {
    title: "Methodology",
    items: ["Agile", "Scrum", "Kanban", "Gitflow Workflow", "FSD"],
  },
]

const links = [
  {
    src: coverLinkedin,
    label: "Linkedin",
    href: "https://www.linkedin.com/",
  },
  {
    src: coverTelegram,
    label: "Telegram",
    href: "https://web.telegram.org/",
  },
  {
    src: coverInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
]

const meta: Meta<typeof UiProfileCard> = {
  title: "Profile/UiProfileCard",
  component: UiProfileCard,
  tags: ["autodocs"],
  argTypes: {
    src: {
      control: false,
    },
    order: {
      options: [1, 2, 3, 4, 5, 6],
      control: { type: "radio" },
    },
  },
  args: {
    src: avatar,
    title: "John Doe",
    description: "Senior Frontend Developer",
    stack,
    links,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiProfileCard>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutPhoto: Story = {
  args: {
    src: undefined,
  },
}

// Только имя и должность
export const Minimal: Story = {
  args: {
    stack: undefined,
    links: undefined,
  },
}

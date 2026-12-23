import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { roboto } from "../../../fonts"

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
    img: coverLinkedin,
    title: "Linkedin",
    link: "https://www.linkedin.com/",
  },
  {
    img: coverTelegram,
    title: "Telegram",
    link: "https://web.telegram.org/",
  },
  {
    img: coverInstagram,
    title: "Instagram",
    link: "https://www.instagram.com/",
  },
]

const meta: Meta<typeof UiProfileCard> = {
  title: "New/UiProfileCard",
  component: UiProfileCard,
  tags: ["autodocs"],
  argTypes: {
    img: {
      control: false,
    },
  },
  args: {
    img: avatar,
    title: "John Doe",
    subtitle: "Senior Frontend Developer",
    stack,
    links,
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
} satisfies Meta<typeof UiProfileCard>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutPhoto: Story = {
  args: {
    img: undefined,
  },
}

// Только имя и должность
export const Minimal: Story = {
  args: {
    stack: undefined,
    links: undefined,
  },
}

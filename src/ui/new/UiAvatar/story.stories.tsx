import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Code } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiAvatar from "./UiAvatar"

import avatar from "../../../../resources/img/avatar-ai.jpg"

const meta: Meta<typeof UiAvatar> = {
  title: "New/UiAvatar",
  component: UiAvatar,
  tags: ["autodocs"],
  argTypes: {
    img: {
      control: false,
    },
    badgeIcon: {
      control: false,
    },
  },
  args: {
    img: avatar,
    alt: "John Doe",
    badge: "React · Vue · TypeScript",
    badgeIcon: <Code />,
  },
  decorators: [
    // Ширину фото задаёт обёртка; отступы — под кольцо и плашку, выступающие за фото
    (Story) => (
      <div
        className={roboto.className}
        style={{ backgroundColor: "#f3f7fd", padding: "40px 60px" }}
      >
        <div style={{ width: "330px" }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof UiAvatar>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Фото до 260px — плашка по центру снизу
export const Small: Story = {
  args: {},
  decorators: [
    (Story) => (
      <div style={{ width: "240px" }}>
        <Story />
      </div>
    ),
  ],
}

export const WithoutBadge: Story = {
  args: {
    badge: undefined,
  },
}

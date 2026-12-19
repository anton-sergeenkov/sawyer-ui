import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { roboto } from "../../../fonts"

import UiProfile, { options } from "./UiProfile"

import avatar from "../../../../resources/img/avatar.svg"

const meta: Meta<typeof UiProfile> = {
  title: "Surfaces/UiProfile",
  component: UiProfile,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    img: {
      control: false,
    },
  },
  args: {
    img: avatar,
    title: "John Doe",
    subtitle: "React & Vue Frontend Developer",
    theme: "dark",
  },
  decorators: [
    // Тема light — на тёмном фоне
    (Story, context) => (
      <div
        className={roboto.className}
        style={{
          backgroundColor: context.args.theme === "light" ? "#0b0d22" : "#fff",
          padding: "20px",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiProfile>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Как в футере сайта: белый текст на тёмном фоне
export const Light: Story = {
  args: {
    theme: "light",
  },
}

export const WithoutAvatar: Story = {
  args: {
    img: undefined,
  },
}

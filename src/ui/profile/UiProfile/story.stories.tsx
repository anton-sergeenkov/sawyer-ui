import type { Meta, StoryObj } from "@storybook/react-vite"

import UiProfile, { options } from "./UiProfile"

import avatar from "../../../../resources/img/avatar.svg"

const meta: Meta<typeof UiProfile> = {
  title: "Profile/UiProfile",
  component: UiProfile,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    src: {
      control: false,
    },
  },
  args: {
    src: avatar,
    name: "John Doe",
    secondaryText: "React & Vue Frontend Developer",
    theme: "dark",
  },
  decorators: [
    // Тема light — на тёмном фоне
    (Story, context) => (
      <div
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
    src: undefined,
  },
}

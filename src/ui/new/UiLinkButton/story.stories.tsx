import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { GithubLogo, TelegramLogo } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiLinkButton, { options } from "./UiLinkButton"

const meta: Meta<typeof UiLinkButton> = {
  title: "New/UiLinkButton",
  component: UiLinkButton,
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: options.size,
      control: { type: "radio" },
    },
    variant: {
      options: options.variant,
      control: { type: "radio" },
    },
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    icon: {
      control: false,
    },
  },
  args: {
    children: "GitHub",
    href: "https://github.com",
    size: "md",
    variant: "filled",
    theme: "dark",
  },
  decorators: [
    // Светлая кнопка — на тёмном фоне, тёмная — на белом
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
} satisfies Meta<typeof UiLinkButton>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Ссылка на GitHub в шапке: маленькая, светлая рамка
export const GithubOutline: Story = {
  args: {
    children: "GitHub",
    href: "https://github.com",
    size: "sm",
    variant: "outline",
    theme: "light",
    icon: <GithubLogo weight="fill" />,
  },
}

// Кнопка Telegram в блоке контактов: большая, светлая заливка
export const TelegramFilled: Story = {
  args: {
    children: "Message on Telegram",
    href: "https://t.me",
    size: "md",
    variant: "filled",
    theme: "light",
    icon: <TelegramLogo weight="fill" />,
  },
}

export const DarkOutline: Story = {
  args: {
    variant: "outline",
    theme: "dark",
    icon: <GithubLogo weight="fill" />,
  },
}

export const BlueFilled: Story = {
  args: {
    theme: "blue",
  },
}

export const BlueOutline: Story = {
  args: {
    variant: "outline",
    theme: "blue",
  },
}

export const DarkText: Story = {
  args: {
    variant: "text",
    theme: "dark",
  },
}

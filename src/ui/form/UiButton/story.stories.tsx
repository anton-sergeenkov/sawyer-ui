import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { ArrowRight, DownloadSimple, TelegramLogo } from "@phosphor-icons/react"

import UiButton, { options } from "./UiButton"

const meta: Meta<typeof UiButton> = {
  title: "Form/UiButton",
  component: UiButton,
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
    leftSection: {
      control: false,
    },
    rightSection: {
      control: false,
    },
  },
  args: {
    children: "Send message",
    size: "md",
    variant: "filled",
    theme: "dark",
    onClick: fn(),
  },
  decorators: [
    // Светлая кнопка — на тёмном фоне, остальные — на белом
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
} satisfies Meta<typeof UiButton>

export default meta

// Не typeof meta: у ссылки и кнопки разные наборы пропсов, их тип истории не выводится
type Story = StoryObj<typeof UiButton>

export const Basic: Story = {
  args: {},
}

export const Outline: Story = {
  args: {
    variant: "outline",
  },
}

// Без фона и рамки, фон появляется при наведении
export const Subtle: Story = {
  args: {
    variant: "subtle",
  },
}

export const Blue: Story = {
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

export const Light: Story = {
  args: {
    theme: "light",
  },
}

export const LightOutline: Story = {
  args: {
    variant: "outline",
    theme: "light",
  },
}

export const Small: Story = {
  args: {
    size: "sm",
  },
}

export const ExtraSmall: Story = {
  args: {
    size: "xs",
  },
}

export const LeftSection: Story = {
  args: {
    children: "Download CV",
    variant: "outline",
    leftSection: <DownloadSimple />,
  },
}

export const RightSection: Story = {
  args: {
    children: "Next step",
    rightSection: <ArrowRight />,
  },
}

// Ссылка: с href кнопка становится тегом <a>
export const Link: Story = {
  args: {
    children: "Message on Telegram",
    href: "https://t.me/",
    leftSection: <TelegramLogo weight="fill" />,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const DisabledOutline: Story = {
  args: {
    variant: "outline",
    disabled: true,
  },
}

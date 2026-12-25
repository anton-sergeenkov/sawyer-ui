import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { ArrowRight, DownloadSimple } from "@phosphor-icons/react"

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
    disabled: {
      control: { type: "boolean" },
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
    disabled: false,
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiButton>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Outline: Story = {
  args: {
    variant: "outline",
  },
}

export const Small: Story = {
  args: {
    size: "sm",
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

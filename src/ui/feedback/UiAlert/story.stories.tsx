import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"

import UiAlert, { options } from "./UiAlert"

const meta: Meta<typeof UiAlert> = {
  title: "Feedback/UiAlert",
  component: UiAlert,
  tags: ["autodocs"],
  argTypes: {
    type: {
      options: options.type,
      control: { type: "radio" },
    },
    variant: {
      options: options.variant,
      control: { type: "radio" },
    },
    opened: { control: { type: "boolean" } },
  },
  args: {
    children: "Text for Notification",
    type: "success",
    variant: "light",
    opened: true,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiAlert>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Outline: Story = {
  args: {
    type: "info",
    variant: "outline",
  },
}

export const Filled: Story = {
  args: {
    type: "warning",
    variant: "filled",
  },
}

export const CloseButton: Story = {
  args: {
    onClose: fn(),
  },
}

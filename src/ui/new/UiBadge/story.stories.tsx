import type { Meta, StoryObj } from "@storybook/react-vite"

import UiBadge from "./UiBadge"

const meta: Meta<typeof UiBadge> = {
  title: "New/UiBadge",
  component: UiBadge,
  tags: ["autodocs"],
  argTypes: {
    isDot: {
      control: { type: "boolean" },
    },
  },
  args: {
    children: "Frontend Developer · React & Vue",
    isDot: true,
  },
  decorators: [
    // Белый бейдж — на светлом фоне, как на первом экране портфолио
    (Story) => (
      <div style={{ backgroundColor: "#f3f7fd", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutDot: Story = {
  args: {
    isDot: false,
  },
}

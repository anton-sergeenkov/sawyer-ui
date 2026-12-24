import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code } from "@phosphor-icons/react"

import UiIconBadge from "./UiIconBadge"

const meta: Meta<typeof UiIconBadge> = {
  title: "New/UiIconBadge",
  component: UiIconBadge,
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
    },
  },
  args: {
    children: "React · Vue · TypeScript",
    icon: <Code />,
  },
  decorators: [
    // Белая плашка с тенью — на светлом фоне, как на первом экране портфолио
    (Story) => (
      <div style={{ backgroundColor: "#f3f7fd", padding: "20px 20px 40px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiIconBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutIcon: Story = {
  args: {
    icon: undefined,
  },
}

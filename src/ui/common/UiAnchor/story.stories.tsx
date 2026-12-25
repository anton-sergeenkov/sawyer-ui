import type { Meta, StoryObj } from "@storybook/react-vite"

import UiAnchor, { options } from "./UiAnchor"

const meta: Meta<typeof UiAnchor> = {
  title: "Common/UiAnchor",
  component: UiAnchor,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
  },
  args: {
    theme: "blue-underlined",
    href: "https://fonts.google.com/",
    children: "Link",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiAnchor>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

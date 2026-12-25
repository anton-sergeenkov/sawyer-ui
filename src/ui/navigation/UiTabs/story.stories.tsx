import type { Meta, StoryObj } from "@storybook/react-vite"

import UiTabs from "./UiTabs"

const meta: Meta<typeof UiTabs> = {
  title: "Navigation/UiTabs",
  component: UiTabs,
  tags: ["autodocs"],
  args: {
    data: [
      { label: "Profile", content: "Content of the first tab" },
      { label: "Projects", content: "Content of the second tab" },
      { label: "Contacts", content: "Content of the third tab" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiTabs>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

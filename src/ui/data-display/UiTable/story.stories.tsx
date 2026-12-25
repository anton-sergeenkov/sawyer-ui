import type { Meta, StoryObj } from "@storybook/react-vite"

import UiTable from "./UiTable"

const meta: Meta<typeof UiTable> = {
  title: "Data Display/UiTable",
  component: UiTable,
  tags: ["autodocs"],
  argTypes: {
    fullWidth: { control: { type: "boolean" } },
  },
  args: {
    fullWidth: false,
    data: {
      head: ["Name", "Age", "City"],
      body: [
        ["Tony", 23, "Moscow"],
        ["Jack", 27, "London"],
        ["Emma", 31, "Copenhagen"],
      ],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiTable>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
}

// Нет строк: вместо них — текст nothingFoundMessage
export const Empty: Story = {
  args: {
    fullWidth: true,
    data: {
      head: ["Name", "Age", "City"],
      body: [],
    },
  },
}

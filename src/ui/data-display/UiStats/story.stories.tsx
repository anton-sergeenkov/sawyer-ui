import type { Meta, StoryObj } from "@storybook/react-vite"

import UiStats from "./UiStats"

const meta: Meta<typeof UiStats> = {
  title: "Data Display/UiStats",
  component: UiStats,
  tags: ["autodocs"],
  args: {
    data: [
      { value: "7", suffix: "years", label: "in web development" },
      { value: "6", suffix: "years", label: "with React" },
      { value: "4", suffix: "years", label: "with TypeScript" },
      { value: "6", suffix: "projects", label: "of my own" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiStats>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutUnits: Story = {
  args: {
    data: [
      { value: "120+", label: "students" },
      { value: "40", label: "articles" },
      { value: "15", label: "open source packages" },
      { value: "3", label: "courses" },
    ],
  },
}

// Колонок столько, сколько пунктов
export const ThreeItems: Story = {
  args: {
    data: [
      { value: "7", suffix: "years", label: "in web development" },
      { value: "40", suffix: "projects", label: "in production" },
      { value: "120+", label: "students" },
    ],
  },
}

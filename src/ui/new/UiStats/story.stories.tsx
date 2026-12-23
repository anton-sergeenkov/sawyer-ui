import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { roboto } from "../../../fonts"

import UiStats from "./UiStats"

const meta: Meta<typeof UiStats> = {
  title: "New/UiStats",
  component: UiStats,
  tags: ["autodocs"],
  args: {
    list: [
      { value: "7", unit: "years", title: "in web development" },
      { value: "6", unit: "years", title: "with React" },
      { value: "4", unit: "years", title: "with TypeScript" },
      { value: "6", unit: "projects", title: "of my own" },
    ],
  },
  decorators: [
    (Story) => (
      <div
        className={roboto.className}
        style={{ backgroundColor: "#fff", padding: "20px" }}
      >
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
    list: [
      { value: "120+", title: "students" },
      { value: "40", title: "articles" },
      { value: "15", title: "open source packages" },
      { value: "3", title: "courses" },
    ],
  },
}

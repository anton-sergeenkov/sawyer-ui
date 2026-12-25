import type { Meta, StoryObj } from "@storybook/react-vite"

import UiTextGradient, { options } from "./UiTextGradient"

const meta: Meta<typeof UiTextGradient> = {
  title: "Common/UiTextGradient",
  component: UiTextGradient,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
  },
  args: {
    theme: "blue-lightblue",
    children: (
      <h2 style={{ margin: 0, fontWeight: 300 }}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry
      </h2>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#f5f8f7", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiTextGradient>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const GreenBlue: Story = {
  args: {
    theme: "green-blue",
  },
}

export const DarkblueViolet: Story = {
  args: {
    theme: "darkblue-violet",
  },
}

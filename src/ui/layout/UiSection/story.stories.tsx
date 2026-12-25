import type { Meta, StoryObj } from "@storybook/react-vite"

import UiSection, { options } from "./UiSection"

const meta: Meta<typeof UiSection> = {
  title: "Layout/UiSection",
  component: UiSection,
  tags: ["autodocs"],
  argTypes: {
    component: {
      options: options.component,
      control: { type: "radio" },
    },
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    fluid: { control: { type: "boolean" } },
    withPaddingX: { control: { type: "boolean" } },
    withPaddingY: { control: { type: "boolean" } },
  },
  args: {
    children:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    component: "div",
    fluid: false,
    withPaddingX: true,
    withPaddingY: true,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiSection>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const BlueGray: Story = {
  args: {
    theme: "blue-gray",
  },
}

export const BlueWhite: Story = {
  args: {
    theme: "blue-white",
  },
}

export const BlueViolet: Story = {
  args: {
    theme: "blue-violet",
  },
}

export const BlueVioletDarker: Story = {
  args: {
    theme: "blue-violet-darker",
  },
}

export const GreenYellow: Story = {
  args: {
    theme: "green-yellow",
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"

import UiHeader from "./UiHeader"

import Header from "./story-component"

const meta: Meta<typeof UiHeader> = {
  title: "Layout/UiHeader",
  component: UiHeader,
  tags: ["autodocs"],
  argTypes: {
    fullWidth: { control: { type: "boolean" } },
  },
  args: {
    children: <Header />,
    fullWidth: false,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id omnis
          illo, porro esse sed ipsam doloribus libero quis veniam. Accusantium
          laborum soluta iure? Aspernatur delectus enim ratione aliquid minima
          id?
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof UiHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

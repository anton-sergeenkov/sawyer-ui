import type { Meta, StoryObj } from "@storybook/react-vite"

import UiSectionTitle from "./UiSectionTitle"

const meta: Meta<typeof UiSectionTitle> = {
  title: "Layout/UiSectionTitle",
  component: UiSectionTitle,
  tags: ["autodocs"],
  args: {
    eyebrow: "Projects",
    title: "Things I build and run",
    description:
      "Education, writing, open source and a few projects just for fun.",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiSectionTitle>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithAction: Story = {
  args: {
    eyebrow: "Stack",
    title: "Technologies I work with",
    description: undefined,
    action: { label: "All technologies", href: "/stack/" },
  },
}

export const Minimal: Story = {
  args: {
    eyebrow: undefined,
    title: "Experience and approach",
    description: undefined,
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"

import UiAccordion from "./UiAccordion"

const meta: Meta<typeof UiAccordion> = {
  title: "Data Display/UiAccordion",
  component: UiAccordion,
  tags: ["autodocs"],
  argTypes: {
    opened: {
      control: { type: "boolean" },
    },
  },
  args: {
    title: "How do you work with a team?",
    children:
      "I have worked in product companies, outsourcing and startups: Agile, Scrum and Kanban, task analysis, code review and mentoring.",
    opened: false,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiAccordion>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Opened: Story = {
  args: {
    opened: true,
  },
}

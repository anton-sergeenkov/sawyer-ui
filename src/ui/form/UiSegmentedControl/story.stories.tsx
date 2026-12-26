import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import UiSegmentedControl, { options } from "./UiSegmentedControl"

const meta: Meta<typeof UiSegmentedControl> = {
  title: "Form/UiSegmentedControl",
  component: UiSegmentedControl,
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: options.size,
      control: { type: "radio" },
    },
  },
  args: {
    data: [
      { value: "dev", label: "Dev" },
      { value: "fun", label: "Fun" },
    ],
    value: "dev",
    size: "sm",
    "aria-label": "Projects",
    onChange: fn(),
  },
  // Переключатель управляемый: выбор пункта обновляет аргумент value истории
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const onChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <UiSegmentedControl {...args} onChange={onChange} />
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiSegmentedControl>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const ThreeItems: Story = {
  args: {
    data: [
      { value: "all", label: "All projects" },
      { value: "dev", label: "Dev" },
      { value: "fun", label: "Fun" },
    ],
    value: "all",
  },
}

export const ExtraSmall: Story = {
  args: {
    size: "xs",
  },
}

export const Medium: Story = {
  args: {
    size: "md",
  },
}

export const Large: Story = {
  args: {
    size: "lg",
  },
}

export const ExtraLarge: Story = {
  args: {
    size: "xl",
  },
}

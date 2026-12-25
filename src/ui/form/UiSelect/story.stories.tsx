import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import UiSelect, { options } from "./UiSelect"

const data = [
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
]

const meta: Meta<typeof UiSelect> = {
  title: "Form/UiSelect",
  component: UiSelect,
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: options.size,
      control: { type: "radio" },
    },
    error: {
      control: { type: "text" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    grow: {
      control: { type: "boolean" },
    },
  },
  args: {
    data,
    value: "",
    placeholder: "Select platform",
    size: "md",
    disabled: false,
    grow: false,
    onChange: fn(),
  },
  // Поле управляемое: выбор пункта обновляет аргумент value истории
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const onChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <UiSelect {...args} onChange={onChange} />
  },
  decorators: [
    (Story) => (
      <div
        style={{ backgroundColor: "#fff", padding: "20px", height: "260px" }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiSelect>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Label: Story = {
  args: {
    label: "Platform",
    value: "youtube",
  },
}

export const Small: Story = {
  args: {
    label: "Platform",
    value: "youtube",
    size: "sm",
  },
}

export const Error: Story = {
  args: {
    label: "Platform",
    error: "Select a platform",
  },
}

export const Disabled: Story = {
  args: {
    label: "Platform",
    value: "youtube",
    disabled: true,
  },
}

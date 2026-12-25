import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import UiButton from "../UiButton"
import UiInput, { options } from "./UiInput"

const meta: Meta<typeof UiInput> = {
  title: "Form/UiInput",
  component: UiInput,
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
    clearable: {
      control: { type: "boolean" },
    },
    multiline: {
      control: { type: "boolean" },
    },
    grow: {
      control: { type: "boolean" },
    },
  },
  args: {
    placeholder: "Insert your link here",
    value: "",
    size: "md",
    disabled: false,
    clearable: true,
    multiline: false,
    grow: false,
    onChange: fn(),
  },
  // Поле управляемое: ввод и очистка обновляют аргумент value истории
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const onChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <UiInput {...args} onChange={onChange} />
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiInput>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Label: Story = {
  args: {
    label: "Link",
    value: "https://example.com",
  },
}

export const Small: Story = {
  args: {
    label: "Link",
    value: "https://example.com",
    size: "sm",
  },
}

export const Error: Story = {
  args: {
    label: "Link",
    value: "example",
    error: "Enter a full address, for example https://example.com",
  },
}

export const Disabled: Story = {
  args: {
    label: "Link",
    value: "https://example.com",
    disabled: true,
  },
}

export const Multiline: Story = {
  args: {
    label: "Message",
    placeholder: "Insert your text here",
    multiline: true,
    rows: 5,
  },
}

// Поле и кнопка в одной строке: grow — поле занимает свободное место
export const Grow: Story = {
  args: {
    grow: true,
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", gap: "10px" }}>
        <Story />
        <UiButton>Send</UiButton>
      </div>
    ),
  ],
}

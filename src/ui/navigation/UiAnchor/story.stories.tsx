import type { Meta, StoryObj } from "@storybook/react-vite"

import UiAnchor, { options } from "./UiAnchor"

const meta: Meta<typeof UiAnchor> = {
  title: "Navigation/UiAnchor",
  component: UiAnchor,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
  },
  args: {
    theme: "blue-underlined",
    href: "https://fonts.google.com/",
    children: "Link",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiAnchor>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const DarkUnderlined: Story = {
  args: {
    theme: "dark-underlined",
  },
}

export const DarkArrow: Story = {
  args: {
    theme: "dark-arrow",
  },
}

// Внутри текста: размер шрифта — как у текста, длинная ссылка переносится
export const InText: Story = {
  args: {
    children: "a library of open source fonts",
  },
  render: (args) => (
    <p style={{ maxWidth: "260px", margin: 0 }}>
      Google Fonts is <UiAnchor {...args} /> and icons for the web.
    </p>
  ),
}

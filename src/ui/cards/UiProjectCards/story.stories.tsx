import type { Meta, StoryObj } from "@storybook/react-vite"

import UiProjectCards, { options } from "./UiProjectCards"
import { options as optionsUiAnchor } from "../../navigation/UiAnchor"

import coverImage from "../../../../resources/img/card.svg"

// Описания разной длины: ссылки всё равно на одной линии внизу карточек
const data = [
  {
    title: "Title",
    href: "https://www.youtube.com/",
    src: coverImage,
    description: "School of Frontend Development, courses and mentoring",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "YouTube", href: "https://www.youtube.com/" },
    ],
  },
  {
    title: "Blog",
    href: "https://www.youtube.com/",
    src: coverImage,
    description: "Short description",
    links: [{ label: "Website", href: "https://www.youtube.com/" }],
  },
  {
    title: "Articles",
    href: "https://www.youtube.com/",
    src: coverImage,
    description:
      "A longer description of the project that takes several lines in the card",
    links: [
      { label: "Telegram Channel", href: "https://telegram.org/" },
      { label: "GitHub", href: "https://github.com/" },
    ],
  },
]

const meta: Meta<typeof UiProjectCards> = {
  title: "Cards/UiProjectCards",
  component: UiProjectCards,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    themeLink: {
      options: optionsUiAnchor.theme,
      control: { type: "radio" },
    },
    withOptions: {
      control: { type: "boolean" },
    },
  },
  args: {
    theme: "light",
    themeLink: "dark-arrow",
    data,
    withOptions: false,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#f5f8f7", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiProjectCards>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithOptions: Story = {
  args: {
    withOptions: true,
  },
}

export const Dark: Story = {
  args: {
    theme: "dark",
  },
}

export const BlueViolet: Story = {
  args: {
    theme: "blue-violet",
  },
}

export const GreenYellow: Story = {
  args: {
    theme: "green-yellow",
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"

import UiProjectCards, { options } from "./UiProjectCards"
import { options as optionsUiAnchor } from "../../common/UiAnchor"

import coverImage from "../../../../resources/img/card.svg"

// Описания разной длины: ссылки всё равно на одной линии внизу карточек
const items = [
  {
    title: "Title",
    link: "https://www.youtube.com/",
    img: coverImage,
    description: "School of Frontend Development, courses and mentoring",
    links: [
      { name: "Instagram", link: "https://www.instagram.com/" },
      { name: "YouTube", link: "https://www.youtube.com/" },
    ],
  },
  {
    title: "Blog",
    link: "https://www.youtube.com/",
    img: coverImage,
    description: "Short description",
    links: [{ name: "Website", link: "https://www.youtube.com/" }],
  },
  {
    title: "Articles",
    link: "https://www.youtube.com/",
    img: coverImage,
    description:
      "A longer description of the project that takes several lines in the card",
    links: [
      { name: "Telegram Channel", link: "https://telegram.org/" },
      { name: "GitHub", link: "https://github.com/" },
    ],
  },
]

const meta: Meta<typeof UiProjectCards> = {
  title: "Layout/UiProjectCards",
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
    isOptions: {
      control: { type: "boolean" },
    },
  },
  args: {
    theme: "light",
    themeLink: "dark-arrow",
    items,
    isOptions: true,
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

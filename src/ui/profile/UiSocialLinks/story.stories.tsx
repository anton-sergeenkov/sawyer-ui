import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import UiSocialLinks, { options } from "./UiSocialLinks"

import coverInstagram from "../../../../resources/img/social/instagram.svg"
import coverLinkedin from "../../../../resources/img/social/linkedin.svg"
import coverTelegram from "../../../../resources/img/social/telegram.svg"

// У пунктов и src, и icon: тема basic показывает src, тема light — icon
const items = [
  {
    src: coverInstagram,
    icon: <InstagramLogo weight="fill" />,
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    src: coverLinkedin,
    icon: <LinkedinLogo weight="fill" />,
    label: "Linkedin",
    href: "https://www.linkedin.com/",
  },
  {
    src: coverTelegram,
    icon: <TelegramLogo weight="fill" />,
    label: "Telegram",
    href: "https://web.telegram.org/",
  },
]

const meta: Meta<typeof UiSocialLinks> = {
  title: "Profile/UiSocialLinks",
  component: UiSocialLinks,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
  },
  args: {
    data: items,
    theme: "basic",
  },
  decorators: [
    // Тема light — на тёмном фоне
    (Story, context) => (
      <div
        style={{
          backgroundColor: context.args.theme === "light" ? "#0b0d22" : "#fff",
          padding: "10px",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiSocialLinks>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Тёмные иконки в белых кругах — пункты задают icon вместо src
export const BasicIcons: Story = {
  args: {
    data: [
      {
        icon: <TelegramLogo />,
        label: "Telegram",
        href: "https://web.telegram.org/",
      },
      {
        icon: <LinkedinLogo />,
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
      },
      { icon: <GithubLogo />, label: "GitHub", href: "https://github.com/" },
      {
        icon: <InstagramLogo />,
        label: "Instagram",
        href: "https://www.instagram.com/",
      },
    ],
  },
}

// Белые иконки в тонких кругах, для тёмного фона
export const Light: Story = {
  args: {
    theme: "light",
    data: [
      {
        icon: <LinkedinLogo weight="fill" />,
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
      },
      {
        icon: <TelegramLogo weight="fill" />,
        label: "Telegram",
        href: "https://web.telegram.org/",
      },
      {
        icon: <GithubLogo weight="fill" />,
        label: "GitHub",
        href: "https://github.com/",
      },
      {
        icon: <InstagramLogo weight="fill" />,
        label: "Instagram",
        href: "https://www.instagram.com/",
      },
    ],
  },
}

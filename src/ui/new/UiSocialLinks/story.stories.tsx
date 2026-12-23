import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiSocialLinks, { options } from "./UiSocialLinks"

import coverInstagram from "../../../../resources/img/social/instagram.svg"
import coverLinkedin from "../../../../resources/img/social/linkedin.svg"
import coverTelegram from "../../../../resources/img/social/telegram.svg"

// У пунктов и img, и icon: тема basic показывает img, тема light — icon
const items = [
  {
    img: coverInstagram,
    icon: <InstagramLogo weight="fill" />,
    title: "Instagram",
    link: "https://www.instagram.com/",
  },
  {
    img: coverLinkedin,
    icon: <LinkedinLogo weight="fill" />,
    title: "Linkedin",
    link: "https://www.linkedin.com/",
  },
  {
    img: coverTelegram,
    icon: <TelegramLogo weight="fill" />,
    title: "Telegram",
    link: "https://web.telegram.org/",
  },
]

const meta: Meta<typeof UiSocialLinks> = {
  title: "New/UiSocialLinks",
  component: UiSocialLinks,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
  },
  args: {
    list: items,
    theme: "basic",
  },
  decorators: [
    // Тема light — на тёмном фоне
    (Story, context) => (
      <div
        className={roboto.className}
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

// Тёмные иконки в белых кругах — пункты задают icon вместо img
export const BasicIcons: Story = {
  args: {
    list: [
      {
        icon: <TelegramLogo />,
        title: "Telegram",
        link: "https://web.telegram.org/",
      },
      {
        icon: <LinkedinLogo />,
        title: "LinkedIn",
        link: "https://www.linkedin.com/",
      },
      { icon: <GithubLogo />, title: "GitHub", link: "https://github.com/" },
      {
        icon: <InstagramLogo />,
        title: "Instagram",
        link: "https://www.instagram.com/",
      },
    ],
  },
}

// Белые иконки в тонких кругах, для тёмного фона
export const Light: Story = {
  args: {
    theme: "light",
    list: [
      {
        icon: <LinkedinLogo weight="fill" />,
        title: "LinkedIn",
        link: "https://www.linkedin.com/",
      },
      {
        icon: <TelegramLogo weight="fill" />,
        title: "Telegram",
        link: "https://web.telegram.org/",
      },
      {
        icon: <GithubLogo weight="fill" />,
        title: "GitHub",
        link: "https://github.com/",
      },
      {
        icon: <InstagramLogo weight="fill" />,
        title: "Instagram",
        link: "https://www.instagram.com/",
      },
    ],
  },
}

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiQrPanel from "./UiQrPanel"
import type { IUiQrPanelItem } from "./UiQrPanel"

const items: IUiQrPanelItem[] = [
  {
    title: "Telegram",
    icon: <TelegramLogo />,
    value: "https://t.me/",
    link: { title: "t.me", href: "https://t.me/" },
  },
  {
    title: "Instagram",
    icon: <InstagramLogo />,
    value: "https://www.instagram.com/",
    link: { title: "instagram.com", href: "https://www.instagram.com/" },
  },
  {
    title: "LinkedIn",
    icon: <LinkedinLogo />,
    value: "https://www.linkedin.com/",
    link: { title: "linkedin.com", href: "https://www.linkedin.com/" },
  },
  {
    title: "GitHub",
    icon: <GithubLogo />,
    value: "https://github.com/",
    link: { title: "github.com", href: "https://github.com/" },
  },
]

const meta: Meta<typeof UiQrPanel> = {
  title: "New/UiQrPanel",
  component: UiQrPanel,
  tags: ["autodocs"],
  argTypes: {
    list: {
      control: false,
    },
    minModules: {
      control: { type: "number", min: 21, max: 177, step: 4 },
    },
  },
  args: {
    list: items,
    buttonTitle: "Open",
    minModules: 37,
  },
  decorators: [
    (Story) => (
      <div
        className={roboto.className}
        style={{ maxWidth: "1150px", backgroundColor: "#fff", padding: "20px" }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiQrPanel>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Без link: ни подписи, ни кнопки
export const WithoutLinks: Story = {
  args: {
    list: items.map((item) => ({ ...item, link: undefined })),
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import UiQrPanel from "./UiQrPanel"
import type { IUiQrPanelItem } from "./UiQrPanel"

const items: IUiQrPanelItem[] = [
  {
    label: "Telegram",
    icon: <TelegramLogo />,
    value: "https://t.me/",
    link: { label: "t.me", href: "https://t.me/" },
  },
  {
    label: "Instagram",
    icon: <InstagramLogo />,
    value: "https://www.instagram.com/",
    link: { label: "instagram.com", href: "https://www.instagram.com/" },
  },
  {
    label: "LinkedIn",
    icon: <LinkedinLogo />,
    value: "https://www.linkedin.com/",
    link: { label: "linkedin.com", href: "https://www.linkedin.com/" },
  },
  {
    label: "GitHub",
    icon: <GithubLogo />,
    value: "https://github.com/",
    link: { label: "github.com", href: "https://github.com/" },
  },
]

const meta: Meta<typeof UiQrPanel> = {
  title: "QR/UiQrPanel",
  component: UiQrPanel,
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: false,
    },
    minModules: {
      control: { type: "number", min: 21, max: 177, step: 4 },
    },
  },
  args: {
    data: items,
    buttonLabel: "Open",
    minModules: 37,
  },
  decorators: [
    (Story) => (
      <div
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
    data: items.map((item) => ({ ...item, link: undefined })),
  },
}

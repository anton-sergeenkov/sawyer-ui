import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  GithubLogo,
  Globe,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiQrCode from "./UiQrCode"
import QrDownload from "./story-component"

// Иконки для выбора в панели Controls
const ICONS = {
  None: undefined,
  GitHub: <GithubLogo />,
  Telegram: <TelegramLogo />,
  Instagram: <InstagramLogo />,
  LinkedIn: <LinkedinLogo />,
  Website: <Globe />,
}

const meta: Meta<typeof UiQrCode> = {
  title: "New/UiQrCode",
  component: UiQrCode,
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "text" },
    },
    icon: {
      options: Object.keys(ICONS),
      mapping: ICONS,
      control: { type: "select" },
    },
    minModules: {
      control: { type: "number", min: 21, max: 177, step: 4 },
    },
  },
  args: {
    value: "https://github.com/",
    icon: "GitHub",
  },
  decorators: [
    // Белое поле вокруг кода нужно камере
    (Story) => (
      <div
        className={roboto.className}
        style={{ backgroundColor: "#fff", padding: "32px" }}
      >
        <div style={{ maxWidth: "240px" }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof UiQrCode>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutIcon: Story = {
  args: {
    icon: "None",
  },
}

// Адрес короткий, а сетка — как у длинного: точки и метки мельче
export const MinModules: Story = {
  args: {
    minModules: 37,
  },
}

// Генератор: адрес, иконка и сетка меняются в панели Controls, код сохраняется в SVG
export const Download: Story = {
  render: (args) => <QrDownload {...args} />,
}

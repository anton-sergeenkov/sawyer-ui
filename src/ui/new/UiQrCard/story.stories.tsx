import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiQrCard from "./UiQrCard"

// Тестовый код, ведёт на https://github.com/
import qrGithub from "../../../../resources/img/qr-github.svg"

// Адреса разной длины: без minModules сетка у кодов была бы разной
const CARDS = [
  {
    title: "GitHub",
    icon: <GithubLogo />,
    value: "https://github.com/",
    link: { title: "github.com", href: "https://github.com/" },
  },
  {
    title: "Telegram",
    icon: <TelegramLogo />,
    value: "https://t.me/",
    link: { title: "t.me", href: "https://t.me/" },
  },
  {
    title: "LinkedIn",
    icon: <LinkedinLogo />,
    value: "https://www.linkedin.com/",
    link: { title: "linkedin.com", href: "https://www.linkedin.com/" },
  },
  {
    title: "Instagram",
    icon: <InstagramLogo />,
    value: "https://www.instagram.com/",
    link: { title: "instagram.com", href: "https://www.instagram.com/" },
  },
]

const meta: Meta<typeof UiQrCard> = {
  title: "New/UiQrCard",
  component: UiQrCard,
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
    },
    img: {
      control: false,
    },
    minModules: {
      control: { type: "number", min: 21, max: 177, step: 4 },
    },
  },
  args: {
    title: "GitHub",
    icon: <GithubLogo />,
    value: "https://github.com/",
    link: { title: "github.com", href: "https://github.com/" },
  },
  decorators: [
    (Story, context) => (
      <div
        className={roboto.className}
        style={{ backgroundColor: "#fff", padding: "20px" }}
      >
        {/* Ширину карточке задаёт родитель, здесь — как в ряду из четырёх */}
        <div style={{ maxWidth: context.name === "Grid" ? undefined : 272 }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof UiQrCard>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Готовая картинка вместо value
export const WithImage: Story = {
  args: {
    value: undefined,
    img: qrGithub,
  },
}

export const WithoutLink: Story = {
  args: {
    link: undefined,
  },
}

// Без верхней строки: иконка только в центре кода
export const WithoutTitle: Story = {
  args: {
    title: undefined,
  },
}

// Ни заголовка, ни ссылки
export const OnlyCode: Story = {
  args: {
    title: undefined,
    link: undefined,
  },
}

// Ряд карточек: колонки задаёт страница, одинаковый вид кодов — minModules
export const Grid: Story = {
  args: {
    minModules: 37,
  },
  render: ({ minModules }) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "20px",
      }}
    >
      {CARDS.map((card) => (
        <UiQrCard key={card.title} {...card} minModules={minModules} />
      ))}
    </div>
  ),
}

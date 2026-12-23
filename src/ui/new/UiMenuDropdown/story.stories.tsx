import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { DownloadSimple, QrCode, Stack, User } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiMenuDropdown, { options } from "./UiMenuDropdown"
import type { IUiMenuDropdownItem } from "./UiMenuDropdown"

const items: IUiMenuDropdownItem[] = [
  { title: "English version", path: "/cv-en.pdf", endIcon: "pdf" },
  { title: "Russian version", path: "/cv-ru.pdf", endIcon: "pdf" },
]

const meta: Meta<typeof UiMenuDropdown> = {
  title: "New/UiMenuDropdown",
  component: UiMenuDropdown,
  tags: ["autodocs"],
  argTypes: {
    type: {
      options: options.type,
      control: { type: "radio" },
    },
    size: {
      options: options.size,
      control: { type: "radio" },
    },
    variant: {
      options: options.variant,
      control: { type: "radio" },
    },
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    position: {
      options: options.position,
      control: { type: "radio" },
    },
    icon: {
      control: false,
    },
  },
  args: {
    title: "Download CV",
    list: items,
    type: "links",
    size: "md",
    variant: "filled",
    theme: "dark",
    position: "bottom-start",
  },
  decorators: [
    // Светлая кнопка — на тёмном фоне, тёмная — на белом
    (Story, context) => (
      <div
        className={roboto.className}
        style={{
          backgroundColor: context.args.theme === "light" ? "#0b0d22" : "#fff",
          padding: "20px",
          minHeight: "160px",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiMenuDropdown>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithIcon: Story = {
  args: {
    icon: <DownloadSimple weight="bold" />,
  },
}

// Кнопка в шапке: маленькая, светлая, меню по правому краю
export const LightFilledSmall: Story = {
  args: {
    title: "CV",
    size: "sm",
    variant: "filled",
    theme: "light",
    icon: <DownloadSimple weight="bold" />,
    position: "bottom-end",
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Story />
      </div>
    ),
  ],
}

export const LightOutline: Story = {
  args: {
    variant: "outline",
    theme: "light",
    icon: <DownloadSimple weight="bold" />,
  },
}

export const DarkOutline: Story = {
  args: {
    variant: "outline",
    theme: "dark",
    icon: <DownloadSimple weight="bold" />,
  },
}

// Синяя, акцентный цвет: например, кнопка в шапке
export const BlueFilledSmall: Story = {
  args: {
    title: "CV",
    size: "sm",
    theme: "blue",
  },
}

export const BlueOutline: Story = {
  args: {
    variant: "outline",
    theme: "blue",
    icon: <DownloadSimple weight="bold" />,
  },
}

// Меню страниц сайта: текущий путь (мок next/navigation) выделен цветом
export const Routes: Story = {
  args: {
    title: "Menu",
    type: "routes",
    size: "sm",
    variant: "text",
    list: [
      { title: "Profile", path: "/" },
      { title: "Technologies Stack", path: "/stack/" },
      { title: "QR", path: "/qr/" },
    ],
  },
  parameters: {
    nextjs: { navigation: { pathname: "/stack/" } },
  },
}

// Иконки слева от названий пунктов
export const RoutesWithIcons: Story = {
  args: {
    title: "Menu",
    type: "routes",
    size: "sm",
    variant: "text",
    list: [
      { title: "Profile", path: "/", startIcon: <User /> },
      { title: "Technologies Stack", path: "/stack/", startIcon: <Stack /> },
      { title: "QR", path: "/qr/", startIcon: <QrCode /> },
    ],
  },
  parameters: {
    nextjs: { navigation: { pathname: "/stack/" } },
  },
}

// Значки пунктов: pdf, doc и пункт без значка
export const ItemIcons: Story = {
  args: {
    title: "Documents",
    list: [
      { title: "Resume", path: "/resume.pdf", endIcon: "pdf" },
      { title: "Cover letter", path: "/cover-letter.doc", endIcon: "doc" },
      { title: "Portfolio", path: "https://example.com" },
      {
        title: "Archive",
        path: "/archive.pdf",
        endIcon: "pdf",
        disabled: true,
      },
    ],
  },
}

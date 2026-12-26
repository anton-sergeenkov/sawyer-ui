import type { Meta, StoryObj } from "@storybook/react-vite"
import { DownloadSimple, QrCode, Stack, User } from "@phosphor-icons/react"

import UiNavDropdown, { options } from "./UiNavDropdown"
import type { IUiNavDropdownItem } from "./UiNavDropdown"

const items: IUiNavDropdownItem[] = [
  { label: "English version", href: "/cv-en.pdf", rightSection: "pdf" },
  { label: "Russian version", href: "/cv-ru.pdf", rightSection: "pdf" },
]

const meta: Meta<typeof UiNavDropdown> = {
  title: "Navigation/UiNavDropdown",
  component: UiNavDropdown,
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
    leftSection: {
      control: false,
    },
  },
  args: {
    label: "Download CV",
    data: items,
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
} satisfies Meta<typeof UiNavDropdown>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithIcon: Story = {
  args: {
    leftSection: <DownloadSimple />,
  },
}

// Кнопка в шапке: маленькая, светлая, меню по правому краю
export const LightFilledSmall: Story = {
  args: {
    label: "CV",
    size: "sm",
    variant: "filled",
    theme: "light",
    leftSection: <DownloadSimple />,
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
    leftSection: <DownloadSimple />,
  },
}

export const DarkOutline: Story = {
  args: {
    variant: "outline",
    theme: "dark",
    leftSection: <DownloadSimple />,
  },
}

// Самая маленькая, акцентный цвет: например, кнопка в шапке
export const BlueFilledExtraSmall: Story = {
  args: {
    label: "CV",
    size: "xs",
    theme: "blue",
  },
}

export const BlueOutline: Story = {
  args: {
    variant: "outline",
    theme: "blue",
    leftSection: <DownloadSimple />,
  },
}

// Меню страниц сайта: текущий путь (parameters.pathname) выделен цветом
export const Routes: Story = {
  args: {
    label: "Menu",
    type: "routes",
    size: "sm",
    variant: "subtle",
    data: [
      { label: "Profile", href: "/" },
      { label: "Technologies Stack", href: "/stack/" },
      { label: "QR", href: "/qr/" },
    ],
  },
  parameters: {
    pathname: "/stack/",
  },
}

// Иконки слева от названий пунктов
export const RoutesWithIcons: Story = {
  args: {
    label: "Menu",
    type: "routes",
    size: "sm",
    variant: "subtle",
    data: [
      { label: "Profile", href: "/", leftSection: <User /> },
      { label: "Technologies Stack", href: "/stack/", leftSection: <Stack /> },
      { label: "QR", href: "/qr/", leftSection: <QrCode /> },
    ],
  },
  parameters: {
    pathname: "/stack/",
  },
}

// Значки пунктов: pdf, doc и пункт без значка
export const ItemIcons: Story = {
  args: {
    label: "Documents",
    data: [
      { label: "Resume", href: "/resume.pdf", rightSection: "pdf" },
      { label: "Cover letter", href: "/cover-letter.doc", rightSection: "doc" },
      { label: "Portfolio", href: "https://example.com" },
      {
        label: "Archive",
        href: "/archive.pdf",
        rightSection: "pdf",
        disabled: true,
      },
    ],
  },
}

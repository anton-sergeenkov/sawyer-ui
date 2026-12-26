import type { Meta, StoryObj } from "@storybook/react-vite"
import { QrCode, Stack, User } from "@phosphor-icons/react"

import UiNavMenu from "./UiNavMenu"

const meta: Meta<typeof UiNavMenu> = {
  title: "Navigation/UiNavMenu",
  component: UiNavMenu,
  tags: ["autodocs"],
  args: {
    data: [
      { label: "Profile", href: "/", leftSection: <User /> },
      { label: "Technologies Stack", href: "/stack/", leftSection: <Stack /> },
      { label: "QR", href: "/qr/", leftSection: <QrCode /> },
    ],
    label: "Menu",
  },
  // Текущая страница: пункт с этим адресом выделен цветом
  parameters: {
    pathname: "/stack/",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiNavMenu>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Экран телефона: вместо ссылок — кнопка со списком. На страницу Docs история
// не выводится: ширина экрана там не меняется, и вид был бы как у Basic
export const Mobile: Story = {
  args: {},
  tags: ["!autodocs"],
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
}

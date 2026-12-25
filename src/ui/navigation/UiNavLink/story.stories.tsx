import type { Meta, StoryObj } from "@storybook/react-vite"

import UiTypography from "../../data-display/UiTypography"
import UiNavLink from "./UiNavLink"

const meta: Meta<typeof UiNavLink> = {
  title: "Navigation/UiNavLink",
  component: UiNavLink,
  tags: ["autodocs"],
  argTypes: {
    target: {
      options: [undefined, "_blank"],
      control: { type: "radio" },
    },
  },
  args: {
    label: "Contacts",
    href: "/contacts",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px", width: "200px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiNavLink>

export default meta

type Story = StoryObj<typeof meta>

// Страница сайта
export const Basic: Story = {
  args: {},
}

// Текущая страница: путь (parameters.pathname) совпадает с href
export const Active: Story = {
  parameters: {
    pathname: "/contacts",
  },
}

// Отключённый пункт: без ссылки
export const Disabled: Story = {
  args: {
    label: "Contacts",
    href: "/contacts",
    disabled: true,
  },
}

// Раздел страницы
export const Hash: Story = {
  args: {
    label: "About",
    href: "#about",
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <UiTypography component="h3" id="about">
          About
        </UiTypography>
      </>
    ),
  ],
}

// Другой сайт: открывается в новой вкладке, справа стрелка ↗
export const External: Story = {
  args: {
    label: "GitHub",
    href: "https://github.com/",
  },
}

// Файл сайта: открывается в новой вкладке
export const File: Story = {
  args: {
    label: "CV",
    href: "/cv.pdf",
    target: "_blank",
  },
}

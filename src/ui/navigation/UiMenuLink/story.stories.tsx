import type { Meta, StoryObj } from "@storybook/react-vite"

import UiMenuLink from "./UiMenuLink"

const meta: Meta<typeof UiMenuLink> = {
  title: "Navigation/UiMenuLink",
  component: UiMenuLink,
  tags: ["autodocs"],
  argTypes: {
    target: {
      options: [undefined, "_blank"],
      control: { type: "radio" },
    },
  },
  args: {
    item: { title: "Contacts", path: "/contacts" },
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px", width: "200px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiMenuLink>

export default meta

type Story = StoryObj<typeof meta>

// Страница сайта
export const Basic: Story = {
  args: {},
}

// Текущая страница: путь (parameters.pathname) совпадает с item.path
export const Active: Story = {
  parameters: {
    pathname: "/contacts",
  },
}

// Отключённый пункт: без ссылки
export const Disabled: Story = {
  args: {
    item: { title: "Contacts", path: "/contacts", disabled: true },
  },
}

// Раздел страницы
export const Hash: Story = {
  args: {
    item: { title: "About", path: "#about" },
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <h3 id="about">About</h3>
      </>
    ),
  ],
}

// Другой сайт: открывается в новой вкладке
export const External: Story = {
  args: {
    item: { title: "GitHub", path: "https://github.com/" },
  },
}

// Файл сайта: открывается в новой вкладке
export const File: Story = {
  args: {
    item: { title: "CV", path: "/cv.pdf" },
    target: "_blank",
  },
}

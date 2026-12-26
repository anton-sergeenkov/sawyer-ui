import type { Meta, StoryObj } from "@storybook/react-vite"

import UiHeader from "./UiHeader"
import UiNavDropdown from "../../navigation/UiNavDropdown"
import UiNavMenu from "../../navigation/UiNavMenu"

const meta: Meta<typeof UiHeader> = {
  title: "Layout/UiHeader",
  component: UiHeader,
  tags: ["autodocs"],
  argTypes: {
    fluid: { control: { type: "boolean" } },
    children: { control: false },
  },
  args: {
    children: (
      <>
        <UiNavDropdown
          label="Links"
          size="xs"
          theme="blue"
          data={[
            { label: "Google", href: "https://www.google.com/" },
            { label: "Yandex", href: "https://ya.ru/" },
          ]}
        />
        <UiNavMenu
          data={[
            { label: "About", href: "/about" },
            { label: "Contacts", href: "/contacts" },
            { label: "Section", href: "#section" },
          ]}
        />
      </>
    ),
    fluid: false,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id omnis
          illo, porro esse sed ipsam doloribus libero quis veniam. Accusantium
          laborum soluta iure? Aspernatur delectus enim ratione aliquid minima
          id?
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof UiHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

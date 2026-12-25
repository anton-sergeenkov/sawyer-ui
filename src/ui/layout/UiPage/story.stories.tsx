import type { Meta, StoryObj } from "@storybook/react-vite"

import UiPage from "./UiPage"
import UiFooter from "../UiFooter"
import UiHeader from "../UiHeader"
import UiSection from "../UiSection"
import UiSectionTitle from "../UiSectionTitle"
import UiNavLink from "../../navigation/UiNavLink"
import UiProfile from "../../profile/UiProfile"

import avatar from "../../../../resources/img/avatar.svg"

const meta: Meta<typeof UiPage> = {
  title: "Layout/UiPage",
  component: UiPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    // На странице Docs история — в отдельном окне: высота страницы
    // считается от высоты окна
    docs: {
      story: { inline: false, height: "480px" },
    },
  },
  argTypes: {
    children: { control: false },
    header: { control: false },
    footer: { control: false },
  },
  args: {
    header: (
      <UiHeader>
        <ul>
          <li>
            <UiNavLink label="About" href="/about" />
          </li>
          <li>
            <UiNavLink label="Contacts" href="/contacts" />
          </li>
        </ul>
      </UiHeader>
    ),
    children: (
      <UiSection theme="blue-white">
        <UiSectionTitle
          order={1}
          eyebrow="Page"
          title="The footer stays at the bottom"
          description="Even when there is not much content on the page."
        />
      </UiSection>
    ),
    footer: (
      <UiFooter>
        <UiProfile
          src={avatar}
          name="John Doe"
          secondaryText="React & Vue Frontend Developer"
        />
      </UiFooter>
    ),
  },
} satisfies Meta<typeof UiPage>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

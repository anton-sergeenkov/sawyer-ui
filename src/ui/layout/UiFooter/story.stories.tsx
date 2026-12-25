import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
} from "@phosphor-icons/react"

import UiFooter from "./UiFooter"
import UiProfile from "../../profile/UiProfile"
import UiSocialLinks from "../../profile/UiSocialLinks"

import avatar from "../../../../resources/img/avatar.svg"

const LIST_SOCIALS = [
  {
    icon: <TelegramLogo />,
    label: "Telegram",
    href: "https://web.telegram.org/",
  },
  {
    icon: <LinkedinLogo />,
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
  { icon: <GithubLogo />, label: "GitHub", href: "https://github.com/" },
  {
    icon: <InstagramLogo />,
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
]

const meta: Meta<typeof UiFooter> = {
  title: "Layout/UiFooter",
  component: UiFooter,
  tags: ["autodocs"],
  argTypes: {
    fluid: { control: { type: "boolean" } },
    children: { control: false },
  },
  args: {
    children: (
      <>
        <UiProfile
          src={avatar}
          name="John Doe"
          secondaryText="React & Vue Frontend Developer"
        />
        <UiSocialLinks data={LIST_SOCIALS} />
      </>
    ),
    fluid: false,
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id omnis
          illo, porro esse sed ipsam doloribus libero quis veniam. Accusantium
          laborum soluta iure? Aspernatur delectus enim ratione aliquid minima
          id?
        </p>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiFooter>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

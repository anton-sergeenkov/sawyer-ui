import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { EnvelopeSimple, TelegramLogo } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiGradientPanel, { options } from "./UiGradientPanel"
import UiLinkButton from "../UiLinkButton"
import UiSectionTitle from "../UiSectionTitle"

import styles from "./story.module.css"

const meta: Meta<typeof UiGradientPanel> = {
  title: "New/UiGradientPanel",
  component: UiGradientPanel,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    children: {
      control: false,
    },
  },
  args: {
    theme: "blue-violet",
    children: (
      <>
        <h2 style={{ margin: 0, fontSize: "36px", fontWeight: 300 }}>
          Let&apos;s get in touch
        </h2>
        <p style={{ margin: "12px 0 0", fontWeight: 300 }}>
          Have a project, a question or an idea? Write to me on Telegram or by
          email.
        </p>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div
        className={roboto.className}
        style={{ backgroundColor: "#fff", padding: "20px" }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiGradientPanel>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const BlueVioletDarker: Story = {
  args: {
    theme: "blue-violet-darker",
  },
}

export const GreenYellow: Story = {
  args: {
    theme: "green-yellow",
  },
}

// Секция Contact из портфолио: UiSectionTitle и кнопки внутри панели.
// Раскладку содержимого задаёт приложение — здесь она в story.module.css
export const Contact: Story = {
  args: {
    className: styles.panel,
    children: (
      <>
        <UiSectionTitle
          className={styles.heading}
          eyebrow="Contact"
          title="Let's get in touch"
          description="Have a project, a question or an idea? Write to me on Telegram or by email."
        />
        <div className={styles.actions}>
          <UiLinkButton
            className={styles.button}
            href="https://t.me/"
            theme="dark"
            icon={<TelegramLogo weight="fill" />}
          >
            Message on Telegram
          </UiLinkButton>
          <UiLinkButton
            className={styles.button}
            href="mailto:mail@example.com"
            target="_self"
            variant="outline"
            theme="dark"
            icon={<EnvelopeSimple />}
          >
            Send an email
          </UiLinkButton>
        </div>
      </>
    ),
  },
}

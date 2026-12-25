import type { Meta, StoryObj } from "@storybook/react-vite"

import UiTypography, { options } from "./UiTypography"

const meta: Meta<typeof UiTypography> = {
  title: "Data Display/UiTypography",
  component: UiTypography,
  tags: ["autodocs"],
  argTypes: {
    component: {
      options: options.component,
      control: { type: "radio" },
    },
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    withSpacing: {
      control: { type: "boolean" },
    },
  },
  args: {
    component: "h1",
    theme: "dark",
    withSpacing: true,
    children: "Typography",
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
        <div style={{ borderTop: "1px solid #ececec" }}>Content</div>
      </div>
    ),
  ],
} satisfies Meta<typeof UiTypography>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Все теги подряд
export const Tags: Story = {
  render: () => (
    <>
      <UiTypography component="h1">Heading h1</UiTypography>
      <UiTypography component="h2">Heading h2</UiTypography>
      <UiTypography component="h3">Heading h3</UiTypography>
      <UiTypography component="p">
        A paragraph of text with small spacing above and below
      </UiTypography>
      <UiTypography component="p" theme="gray">
        A gray paragraph, for example a comment
      </UiTypography>
    </>
  ),
}

// Градиент на весь заголовок и на одно слово в нём
export const Gradient: Story = {
  render: () => (
    <>
      <UiTypography component="h2" theme="blue-lightblue">
        Senior Frontend Developer: blue-lightblue
      </UiTypography>
      <UiTypography component="h2" theme="green-blue">
        Senior Frontend Developer: green-blue
      </UiTypography>
      <UiTypography component="h2" theme="darkblue-violet">
        Senior Frontend Developer: darkblue-violet
      </UiTypography>
      <UiTypography component="h2">
        Senior <UiTypography theme="green-blue">Frontend</UiTypography>{" "}
        Developer
      </UiTypography>
    </>
  ),
}

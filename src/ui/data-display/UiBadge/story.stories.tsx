import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code } from "@phosphor-icons/react"

import UiBadge, { options } from "./UiBadge"

const meta: Meta<typeof UiBadge> = {
  title: "Data Display/UiBadge",
  component: UiBadge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: options.variant,
      control: { type: "radio" },
    },
    theme: {
      options: options.theme,
      control: { type: "radio" },
    },
    leftSection: {
      control: false,
    },
  },
  args: {
    children: "React",
    variant: "filled",
    theme: "light",
  },
  decorators: [
    // Белые варианты — на светлом фоне, как на первом экране портфолио
    (Story, context) => (
      <div
        style={{
          backgroundColor:
            context.args.variant === "filled" ? "#fff" : "#f3f7fd",
          padding: "20px 20px 40px",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const Dark: Story = {
  args: {
    theme: "dark",
  },
}

export const Success: Story = {
  args: {
    theme: "success",
  },
}

export const Error: Story = {
  args: {
    theme: "error",
  },
}

// Белый с рамкой
export const Default: Story = {
  args: {
    children: "Frontend Developer · React & Vue",
    variant: "default",
  },
}

// Белый с рамкой и точкой: строка над заголовком
export const Dot: Story = {
  args: {
    children: "Frontend Developer · React & Vue",
    variant: "dot",
  },
}

// Белый с тенью: поверх фото
export const White: Story = {
  args: {
    children: "React · Vue · TypeScript",
    variant: "white",
    leftSection: <Code />,
  },
}

export const WithIcon: Story = {
  args: {
    leftSection: <Code />,
  },
}

// Несколько плашек: отступы и перенос задаёт контейнер
export const List: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
      {["React", "Vue", "Svelte", "TypeScript"].map((title) => (
        <UiBadge key={title} {...args}>
          {title}
        </UiBadge>
      ))}
    </div>
  ),
}

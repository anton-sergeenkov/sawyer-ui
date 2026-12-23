import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Lightning, Target, UsersThree, Wrench } from "@phosphor-icons/react"

import { roboto } from "../../../fonts"

import UiListCards from "./UiListCards"

const meta: Meta<typeof UiListCards> = {
  title: "New/UiListCards",
  component: UiListCards,
  tags: ["autodocs"],
  argTypes: {
    list: {
      control: false,
    },
  },
  args: {
    list: [
      {
        title: "Hard Skills",
        icon: <Lightning />,
        items: [
          "Software Engineer with 7 years of experience in Web Development (React - 6 years, Next.js - 2 years, Vue.js - 2 years, TypeScript - 4 years)",
          "Designing high-load, scalable web applications using modern technologies and development approaches",
        ],
      },
      {
        title: "Technical expertise",
        icon: <Wrench />,
        items: [
          "Application architecture design, business logic and UI development",
          "Unit and E2E testing coverage (Jest, Cypress)",
          "CI/CD, Code Review, Gitflow Workflow",
          "Experience in Backend development (Node.js)",
        ],
      },
      {
        title: "Team Experience",
        icon: <UsersThree />,
        items: [
          "Experience in product companies, outsourcing and startup projects",
          "Agile / Scrum / Kanban work in distributed teams, task analysis, participation in product development",
          "Management experience, optimization of processes in the team, writing documentation",
          "Experience in interviewing, mentoring and teaching in programming schools",
        ],
      },
      {
        title: "Goals",
        icon: <Target />,
        items: ["Full Stack Developer (Node.js)", "Team Lead"],
      },
    ],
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
} satisfies Meta<typeof UiListCards>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutIcons: Story = {
  args: {
    list: [
      {
        title: "Responsibilities",
        items: [
          "Developing new features and maintaining the codebase",
          "Code review and mentoring of junior developers",
        ],
      },
      {
        title: "Achievements",
        items: ["Reduced bundle size by 40%", "Introduced E2E testing"],
      },
    ],
  },
}

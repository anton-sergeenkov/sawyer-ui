import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"
import { fn } from "storybook/test"

import UiButton from "../../form/UiButton"
import UiTypography from "../../data-display/UiTypography"

import UiModal from "./UiModal"

const meta: Meta<typeof UiModal> = {
  title: "Feedback/UiModal",
  component: UiModal,
  tags: ["autodocs"],
  // Без отступов у body, как в приложении: контейнер окна Mantine (position: fixed
  // без left) иначе сдвигается на padding, который Storybook задаёт body
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    opened: {
      control: { type: "boolean" },
    },
    withCloseButton: {
      control: { type: "boolean" },
    },
    trapFocus: {
      control: { type: "boolean" },
    },
    closeOnContentClick: {
      control: { type: "boolean" },
    },
    children: {
      control: false,
    },
  },
  args: {
    opened: false,
    title: "Modal window",
    withCloseButton: true,
    trapFocus: true,
    closeOnContentClick: false,
    onClose: fn(),
  },
  // Окно открывается по кнопке: opened хранится в аргументах истории
  render: function Render(args) {
    const [, updateArgs] = useArgs()

    const onOpen = () => {
      updateArgs({ opened: true })
    }

    const onClose = () => {
      args.onClose()
      updateArgs({ opened: false })
    }

    return (
      <>
        <UiButton onClick={onOpen}>Open modal</UiButton>

        <UiModal {...args} onClose={onClose}>
          <div style={{ maxWidth: "420px" }}>
            <UiTypography component="p">
              The window opens by clicking the button and closes by clicking
              outside it, pressing Esc or the Close button.
            </UiTypography>
            <UiTypography component="p">
              Any content can be placed inside: text, images, forms or other
              ui-kit components.
            </UiTypography>
            <div style={{ marginTop: "15px", textAlign: "right" }}>
              <UiButton onClick={onClose}>Close</UiButton>
            </div>
          </div>
        </UiModal>
      </>
    )
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "10px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiModal>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Без видимого заголовка: название для скринридера — aria-label
export const WithoutTitle: Story = {
  args: {
    title: undefined,
    "aria-label": "About the window",
    withCloseButton: false,
  },
}

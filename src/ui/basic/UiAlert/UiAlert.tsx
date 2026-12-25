import { Alert } from "@mantine/core"
import {
  CheckCircle,
  Info,
  Warning,
  WarningCircle,
} from "@phosphor-icons/react"

// https://mantine.dev/core/alert/

export const options = {
  type: ["success", "info", "warning", "error"],
  variant: ["light", "outline", "filled"],
}

type TType = "success" | "info" | "warning" | "error"
type TVariant = "light" | "outline" | "filled"

interface IType {
  // Цвет темы Mantine
  color: string
  // Заливка для filled: темнее, чтобы на ней читался белый текст
  filledColor: string
  icon: React.ReactNode
}

const TYPES: Record<TType, IType> = {
  success: {
    color: "green",
    filledColor: "#237a3b",
    icon: <CheckCircle size={20} />,
  },
  info: { color: "blue", filledColor: "#1971c2", icon: <Info size={20} /> },
  warning: {
    color: "orange",
    filledColor: "#c2410c",
    icon: <Warning size={20} />,
  },
  error: {
    color: "red",
    filledColor: "#c92a2a",
    icon: <WarningCircle size={20} />,
  },
}

interface IProps {
  children: React.ReactNode
  type?: TType
  variant?: TVariant
  opened?: boolean
  // Есть — справа крестик, по клику вызывается onClose
  onClose?: () => void
  className?: string
}

// Уведомление с иконкой по типу
const UiAlert: React.FC<IProps> = (props) => {
  const {
    children,
    type = "info",
    variant = "light",
    opened = true,
    onClose,
    className,
  } = props

  if (!opened) {
    return null
  }

  const { color, filledColor, icon } = TYPES[type]

  return (
    <Alert
      className={className}
      color={variant === "filled" ? filledColor : color}
      variant={variant}
      icon={icon}
      withCloseButton={!!onClose}
      closeButtonLabel="Close"
      onClose={onClose}
    >
      {children}
    </Alert>
  )
}

export default UiAlert

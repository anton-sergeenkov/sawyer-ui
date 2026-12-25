import cn from "classnames"

import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/badge/

export const options = {
  variant: ["filled", "default", "dot", "white"],
  theme: ["light", "dark", "success", "error"],
}

// filled — заливка, цвет задаёт theme. default — белый с рамкой,
// dot — то же с точкой, white — белый с тенью
type TVariant = "filled" | "default" | "dot" | "white"

type TTheme = "light" | "dark" | "success" | "error"

interface IProps {
  className?: string
  children: React.ReactNode
  variant?: TVariant
  // Цвет заливки, только для variant="filled"
  theme?: TTheme
  // Иконка перед текстом, например <Code /> из @phosphor-icons/react
  leftSection?: React.ReactNode
}

// Плашка с короткой подписью: технология, роль, статус
const UiBadge: React.FC<IProps> = (props) => {
  const {
    className,
    children,
    variant = "filled",
    theme = "light",
    leftSection = null,
  } = props

  return (
    <span
      className={cn(
        styles.container,
        styles[`variant--${variant}`],
        variant === "filled" && checkTheme(theme, styles),
        className,
      )}
    >
      {leftSection && (
        <span className={styles.section} aria-hidden="true">
          {leftSection}
        </span>
      )}
      {/* Обёртка: без неё части подписи, например <b>, разошлись бы на gap */}
      <span>{children}</span>
    </span>
  )
}

export default UiBadge

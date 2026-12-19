import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

export const options = {
  theme: ["basic", "dark-filled", "light-filled"],
}

type TTheme = "basic" | "dark-filled" | "light-filled"

interface IProps {
  theme?: TTheme
  /** Текст заголовка в верхнем регистре */
  isUppercase?: boolean
  className?: string
  children: React.ReactNode
}

const UiHeaderSection: React.FC<IProps> = (props) => {
  const { theme = "basic", isUppercase = false, className, children } = props

  const stylesTheme = checkTheme(theme, styles)
  const stylesUppercase = { [styles.uppercase]: isUppercase }

  if (theme === "dark-filled" || theme === "light-filled") {
    return (
      <h2 className={cn(styles.headerFilled, stylesUppercase, className)}>
        <span className={cn(styles.itemFilled, stylesTheme)}>{children}</span>
      </h2>
    )
  }

  return (
    <h2
      className={cn(
        styles.headerBasic,
        stylesUppercase,
        className,
        stylesTheme,
      )}
    >
      {children}
    </h2>
  )
}

export default UiHeaderSection

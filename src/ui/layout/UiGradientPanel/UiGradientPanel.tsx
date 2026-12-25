import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

export const options = {
  theme: ["blue-violet", "blue-violet-darker", "green-yellow"],
}

export type TTheme = "blue-violet" | "blue-violet-darker" | "green-yellow"

interface IProps {
  className?: string
  children: React.ReactNode
  // Градиент фона
  theme?: TTheme
}

// Панель с градиентным фоном, скруглением и внутренними отступами.
// Раскладку содержимого задаёт приложение через className
const UiGradientPanel: React.FC<IProps> = (props) => {
  const { className, children, theme = "blue-violet" } = props

  const stylesTheme = checkTheme(theme, styles)

  return (
    <div className={cn(styles.container, stylesTheme, className)}>
      {children}
    </div>
  )
}

export default UiGradientPanel

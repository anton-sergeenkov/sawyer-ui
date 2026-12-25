import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

export const options = {
  theme: ["blue-violet", "blue-violet-darker", "green-yellow"],
}

export type TTheme = "blue-violet" | "blue-violet-darker" | "green-yellow"

// Остальные атрибуты <div> (id, ref, aria-* и т.п.) передаются панели
interface IProps extends React.ComponentPropsWithRef<"div"> {
  children: React.ReactNode
  // Градиент фона
  theme?: TTheme
}

// Панель с градиентным фоном, скруглением и внутренними отступами.
// Раскладку содержимого задаёт приложение через className
const UiGradientPanel: React.FC<IProps> = (props) => {
  const { children, theme = "blue-violet", className, ...attributes } = props

  return (
    <div
      {...attributes}
      className={cn(styles.container, checkTheme(theme, styles), className)}
    >
      {children}
    </div>
  )
}

export default UiGradientPanel

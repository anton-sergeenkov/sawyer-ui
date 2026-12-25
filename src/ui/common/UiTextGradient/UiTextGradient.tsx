import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/text/ (variant="gradient")

export const options = {
  theme: ["blue-lightblue", "green-blue", "darkblue-violet"],
}

type TTheme = "blue-lightblue" | "green-blue" | "darkblue-violet"

// Остальные атрибуты <div> (id, ref, aria-* и т.п.) передаются блоку
interface IProps extends React.ComponentPropsWithRef<"div"> {
  children: React.ReactNode
  theme?: TTheme
}

// Текст с градиентной заливкой
const UiTextGradient: React.FC<IProps> = (props) => {
  const { children, theme = "blue-lightblue", className, ...attributes } = props

  return (
    <div
      {...attributes}
      className={cn(styles.item, checkTheme(theme, styles), className)}
    >
      {children}
    </div>
  )
}

export default UiTextGradient

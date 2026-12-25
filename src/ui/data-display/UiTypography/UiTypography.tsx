import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналоги в Mantine: https://mantine.dev/core/text/, https://mantine.dev/core/title/

export const options = {
  component: ["h1", "h2", "h3", "p", "span"],
  theme: ["dark", "gray", "blue-lightblue", "green-blue", "darkblue-violet"],
}

type TComponent = "h1" | "h2" | "h3" | "p" | "span"

type TTheme =
  "dark" | "gray" | "blue-lightblue" | "green-blue" | "darkblue-violet"

// Остальные атрибуты (id, aria-* и т.п.) передаются тегу
interface IProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  // HTML-тег: от него зависят размер шрифта и отступы
  component?: TComponent
  // Цвет текста: dark — тёмный, gray — серый, остальные — градиент
  theme?: TTheme
  // Отступ снизу у заголовков, сверху и снизу — у абзаца
  withSpacing?: boolean
}

// Заголовки и текст
const UiTypography: React.FC<IProps> = (props) => {
  const {
    children,
    component: Component = "span",
    theme = "dark",
    withSpacing = true,
    className,
    ...attributes
  } = props

  return (
    <Component
      {...attributes}
      className={cn(
        styles[Component],
        checkTheme(theme, styles),
        !withSpacing && styles.noSpacing,
        className,
      )}
    >
      {children}
    </Component>
  )
}

export default UiTypography

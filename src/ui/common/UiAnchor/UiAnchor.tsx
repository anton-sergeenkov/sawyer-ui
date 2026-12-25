import cn from "classnames"
import { ArrowUpRight } from "@phosphor-icons/react"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/anchor/

export const options = {
  theme: ["blue-underlined", "dark-underlined", "dark-arrow"],
}

export type TTheme = "blue-underlined" | "dark-underlined" | "dark-arrow"

// Остальные атрибуты <a> (onClick, ref, id, aria-* и т.п.) передаются ссылке
interface IProps extends React.ComponentPropsWithRef<"a"> {
  children: React.ReactNode
  href: string
  theme?: TTheme
}

// Ссылка внутри текста. Ссылка в виде кнопки — UiButton с href
const UiAnchor: React.FC<IProps> = (props) => {
  const {
    className,
    children,
    theme = "blue-underlined",
    // По умолчанию открывается в новой вкладке, как у UiButton
    target = "_blank",
    ...attributes
  } = props

  return (
    <a
      rel={target === "_blank" ? "noreferrer" : undefined}
      {...attributes}
      target={target}
      className={cn(styles.item, checkTheme(theme, styles), className)}
    >
      {children}
      {/* Стрелка ↗ после текста. Неразрывный пробел и обёртка без переноса:
          стрелка не уходит на новую строку без последнего слова */}
      {theme === "dark-arrow" && (
        <span className={styles.arrow}>
          &nbsp;
          <ArrowUpRight aria-hidden="true" />
        </span>
      )}
    </a>
  )
}

export default UiAnchor

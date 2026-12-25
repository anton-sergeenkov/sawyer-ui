import cn from "classnames"
import { ArrowUpRight } from "@phosphor-icons/react"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/anchor/

export const options = {
  theme: ["blue-underlined", "dark-underlined", "dark-arrow"],
}

export type TTheme = "blue-underlined" | "dark-underlined" | "dark-arrow"

interface IProps {
  theme?: TTheme
  className?: string
  children: React.ReactNode
  href: string
  target?: string
}

const UiAnchor: React.FC<IProps> = (props) => {
  const { theme, className, href, target = "_blank", children } = props

  const stylesTheme = checkTheme(theme, styles)

  return (
    <a
      className={cn(styles.item, stylesTheme, className)}
      href={href}
      target={target}
    >
      {children}
      {/* Стрелка ↗ после текста: ссылка ведёт на другой сайт */}
      {theme === "dark-arrow" && (
        <ArrowUpRight className={styles.icon} aria-hidden="true" />
      )}
    </a>
  )
}

export default UiAnchor

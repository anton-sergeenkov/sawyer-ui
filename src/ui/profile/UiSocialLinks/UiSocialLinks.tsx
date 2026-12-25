import cn from "classnames"

import { checkTheme } from "../../../utils"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["basic", "light"],
}

// basic — тёмные иконки icon в белых кругах или картинки src (для светлого фона),
// light — белые иконки icon в тонких светлых кругах (для тёмного фона)
type TTheme = "basic" | "light"

// Пункт задаёт src (картинка, фоном круга) и/или icon (иконка React,
// перекрашивается через currentColor, например <GithubLogo weight="fill" />).
// Если заданы оба, тема basic показывает src, тема light — icon
export interface IUiSocialLinksItem {
  // Название соцсети: подсказка при наведении и текст для скринридера
  label: string
  href: string
  src?: IStaticImageData | string
  icon?: React.ReactNode
}

interface IProps {
  data: IUiSocialLinksItem[]
  theme?: TTheme
  className?: string
}

// Ряд круглых ссылок на соцсети, открываются в новой вкладке
const UiSocialLinks: React.FC<IProps> = (props) => {
  const { data, theme = "basic", className } = props

  return (
    <div className={cn(styles.container, checkTheme(theme, styles), className)}>
      {data.map((element, index) => {
        const isIcon = !!element.icon && (theme === "light" || !element.src)
        const src =
          typeof element.src === "string" ? element.src : element.src?.src
        const isImage = !!src && !isIcon

        return (
          <a
            key={index}
            href={element.href}
            title={element.label}
            aria-label={element.label}
            target="_blank"
            rel="noreferrer"
            className={cn(styles.link, isImage && styles.linkImage)}
            // Кавычки нужны для data:-адресов: Vite встраивает так маленькие SVG
            style={isImage ? { backgroundImage: `url("${src}")` } : undefined}
          >
            {isIcon && (
              <span className={styles.icon} aria-hidden="true">
                {element.icon}
              </span>
            )}
          </a>
        )
      })}
    </div>
  )
}

export default UiSocialLinks

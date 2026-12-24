import cn from "classnames"

import { checkTheme } from "../../../utils"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["basic", "light"],
}

// basic — тёмные иконки icon в белых кругах или картинки img (для светлого фона),
// light — белые иконки icon в тонких светлых кругах (для тёмного фона)
type TTheme = "basic" | "light"

// Пункт задаёт img (картинка, фоном круга) и/или icon (иконка React,
// перекрашивается через currentColor, например <GithubLogo weight="fill" />).
// Если заданы оба, тема basic показывает img, тема light — icon
export interface IUiSocialLinksList {
  img?: IStaticImageData | string
  icon?: React.ReactNode
  title: string
  link: string
}

interface IProps {
  list: IUiSocialLinksList[]
  theme?: TTheme
  className?: string
}

const UiSocialLinks: React.FC<IProps> = (props) => {
  const { list, theme = "basic", className } = props

  const stylesTheme = checkTheme(theme, styles)

  return (
    <div className={cn(styles.container, stylesTheme, className)}>
      {list.map((element, index) => {
        const isIcon = !!element.icon && (theme === "light" || !element.img)
        const src =
          typeof element.img === "string" ? element.img : element.img?.src

        return (
          <a
            key={index}
            href={element.link}
            title={element.title}
            aria-label={element.title}
            target="_blank"
            rel="noreferrer"
            className={cn(styles.link, isIcon && styles.linkIcon)}
            style={
              // Кавычки нужны для data:-адресов: Vite встраивает так маленькие SVG
              src && !isIcon ? { backgroundImage: `url("${src}")` } : undefined
            }
          >
            {isIcon && element.icon}
          </a>
        )
      })}
    </div>
  )
}

export default UiSocialLinks

import cn from "classnames"
import { checkTheme } from "../../../utils"
import UiAnchor from "../../navigation/UiAnchor"
import type { TTheme as TThemeUiAnchor } from "../../navigation/UiAnchor"
import UiOptions from "../../navigation/UiOptions"
import { cardClassName } from "../../shared/card"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["light", "dark", "blue-violet", "green-yellow"],
}

type TTheme = "light" | "dark" | "blue-violet" | "green-yellow"

interface IUiProjectCardsItemLink {
  label: string
  href: string
}

export interface IUiProjectCardsItem {
  title: string
  // Адрес ссылки-логотипа
  href: string
  // Логотип: импорт или адрес файла
  src: IStaticImageData | string
  description: string
  // Ссылки внизу карточки
  links?: IUiProjectCardsItemLink[]
}

interface IProps {
  data: IUiProjectCardsItem[]
  theme?: TTheme
  // Тема ссылок внизу карточки (см. UiAnchor)
  themeLink?: TThemeUiAnchor
  // Кнопка ⋮ в углу карточки: меню с теми же ссылками
  withOptions?: boolean
  className?: string
  // Классы внутренних элементов: item — карточка
  classNames?: { item?: string }
}

// Сетка карточек: логотип, заголовок, описание и ссылки.
// При наведении карточка приподнимается
const UiProjectCards: React.FC<IProps> = (props) => {
  const {
    data,
    theme = "light",
    themeLink = "dark-arrow",
    withOptions = false,
    className,
    classNames,
  } = props

  return (
    <div
      className={cn(styles.gridContainer, checkTheme(theme, styles), className)}
    >
      {data.map((element, index) => {
        const { title, href, src, description, links = [] } = element

        return (
          <div
            className={cn(cardClassName, styles.gridItem, classNames?.item)}
            key={index}
          >
            <a
              href={href}
              className={styles.logo}
              target="_blank"
              rel="noreferrer"
            >
              {/* alt — название: у ссылки-логотипа нет другого текста */}
              <img
                className={styles.logoImg}
                src={typeof src === "string" ? src : src.src}
                alt={title}
              />
            </a>

            <div className={styles.gridContent}>
              <h3 className={styles.header}>{title}</h3>
              <div className={styles.description}>{description}</div>

              {links.length > 0 && (
                <div className={styles.links}>
                  {links.map((link, indexLink) => (
                    <UiAnchor
                      href={link.href}
                      theme={themeLink}
                      key={indexLink}
                    >
                      {link.label}
                    </UiAnchor>
                  ))}
                </div>
              )}

              {withOptions && links.length > 0 && (
                <UiOptions className={styles.options} data={links} />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default UiProjectCards

import cn from "classnames"
import { checkTheme } from "../../../utils"
import UiAnchor from "../../common/UiAnchor"
import type { TTheme as TThemeUiAnchor } from "../../common/UiAnchor"
import UiOptions from "../../surfaces/UiOptions"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["light", "dark", "blue-violet", "green-yellow"],
}

type TTheme = "light" | "dark" | "blue-violet" | "green-yellow"

interface IProjectCardsClasses {
  item: string
}

interface IUiProjectCardsItemLink {
  name: string
  link: string
}

export interface IUiProjectCardsItem {
  title: string
  link: string
  img: IStaticImageData | string
  description: string
  links: IUiProjectCardsItemLink[]
}

interface IProps {
  theme?: TTheme
  themeLink?: TThemeUiAnchor
  classes?: IProjectCardsClasses
  items: IUiProjectCardsItem[]
  isOptions?: boolean
}

// Сетка карточек: логотип, заголовок, описание и ссылки.
// При наведении карточка приподнимается
const UiProjectCards: React.FC<IProps> = (props) => {
  const {
    theme = "light",
    classes = {
      item: "",
    },
    themeLink = "dark-arrow",
    items,
    isOptions = false,
  } = props

  const stylesTheme = checkTheme(theme, styles)

  return (
    <div className={cn(styles.gridContainer, stylesTheme)}>
      {items.map((element, index) => (
        <div className={cn(styles.gridItem, classes.item)} key={index}>
          <a
            href={element.link}
            className={styles.logo}
            target="_blank"
            rel="noreferrer"
          >
            {/* alt — название: у ссылки-логотипа нет другого текста */}
            <img
              className={styles.logoImg}
              src={
                typeof element.img === "string" ? element.img : element.img.src
              }
              alt={element.title}
            />
          </a>

          <div className={styles.gridContent}>
            <h3 className={styles.header}>{element.title}</h3>
            <div className={styles.description}>{element.description}</div>

            {element.links.length > 0 && (
              <div className={styles.links}>
                {element.links.map((itemLink, indexLink) => (
                  <UiAnchor
                    href={itemLink.link}
                    theme={themeLink}
                    key={indexLink}
                  >
                    {itemLink.name}
                  </UiAnchor>
                ))}
              </div>
            )}

            {isOptions && <UiOptions options={element.links} />}
          </div>
        </div>
      ))}
    </div>
  )
}

export default UiProjectCards

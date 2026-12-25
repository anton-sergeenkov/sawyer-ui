import { Fragment } from "react"
import cn from "classnames"
import type { TitleOrder } from "@mantine/core"

import UiBadge from "../../data-display/UiBadge"
import UiTypography from "../../data-display/UiTypography"
import UiPaper from "../../layout/UiPaper"
import UiSocialLinks from "../UiSocialLinks"
import type { IUiSocialLinksItem } from "../UiSocialLinks"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export interface IUiProfileCardStackItem {
  // Группа технологий: Frontend, Backend
  title: string
  // Технологии, каждая — плашка UiBadge
  items: string[]
}

interface IProps {
  // Фото: импорт картинки или адрес. На десктопе — колонка слева, на мобильных — круг
  src?: IStaticImageData | string
  // Имя
  title: string
  // Должность, градиентом
  description?: string
  // Уровень заголовка с именем: 1 — h1, 2 — h2 и т.д. На размер шрифта не влияет
  order?: TitleOrder
  // Стек: строки «› Frontend» с плашками технологий
  stack?: IUiProfileCardStackItem[]
  // Соцсети: UiSocialLinks
  links?: IUiSocialLinksItem[]
  className?: string
}

// Плашка автора: фото, имя, должность, стек и соцсети — первый экран сайта-портфолио
const UiProfileCard: React.FC<IProps> = (props) => {
  const { src, title, description, order = 1, stack, links, className } = props

  const Heading = `h${order}` as const

  return (
    <UiPaper className={cn(styles.container, className)} withPadding={false}>
      {src && (
        <div className={styles.photo}>
          <img
            className={styles.photoImg}
            src={typeof src === "string" ? src : src.src}
            alt=""
          />
        </div>
      )}

      <div className={styles.content}>
        <Heading className={styles.heading}>{title}</Heading>

        {description && (
          <UiTypography
            className={styles.heading}
            component="p"
            theme="blue-lightblue"
          >
            {description}
          </UiTypography>
        )}

        {stack && stack.length > 0 && (
          <div className={styles.stack}>
            {stack.map((element, index) => (
              <Fragment key={index}>
                <div className={styles.stackTitle}>› {element.title}</div>
                <div className={styles.stackItems}>
                  {element.items.map((item, itemIndex) => (
                    <UiBadge key={itemIndex}>{item}</UiBadge>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        )}

        {links && links.length > 0 && <UiSocialLinks data={links} />}
      </div>
    </UiPaper>
  )
}

export default UiProfileCard

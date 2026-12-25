import { Fragment } from "react"
import cn from "classnames"

import UiBadge from "../../basic/UiBadge"
import UiTextGradient from "../../common/UiTextGradient"
import UiLayoutPaper from "../../layout/UiLayoutPaper"
import UiSocialLinks from "../UiSocialLinks"
import type { IUiSocialLinksList } from "../UiSocialLinks"
import type { IListCommon, IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

interface IProps {
  // Фото: импорт картинки или адрес. На десктопе — колонка слева, на мобильных — круг
  img?: IStaticImageData | string
  // Имя (h1) и должность (h2, градиентом)
  title: string
  subtitle?: string
  // Стек: строки «› Frontend» с плашками технологий
  stack?: IListCommon[]
  // Соцсети: UiSocialLinks
  links?: IUiSocialLinksList[]
  className?: string
}

// Плашка автора: фото, имя, должность, стек и соцсети — первый экран сайта-портфолио
const UiProfileCard: React.FC<IProps> = (props) => {
  const { img, title, subtitle, stack, links, className } = props

  const src = typeof img === "string" ? img : img?.src

  return (
    <UiLayoutPaper
      className={cn(styles.container, className)}
      withPadding={false}
    >
      {src && (
        <div className={styles.photo}>
          <img className={styles.photoImg} src={src} alt="" />
        </div>
      )}

      <div className={styles.content}>
        <h1 className={cn(styles.heading, styles.title)}>{title}</h1>

        {subtitle && (
          <UiTextGradient theme="blue-lightblue">
            <h2 className={cn(styles.heading, styles.subtitle)}>{subtitle}</h2>
          </UiTextGradient>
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

        {links && links.length > 0 && <UiSocialLinks list={links} />}
      </div>
    </UiLayoutPaper>
  )
}

export default UiProfileCard

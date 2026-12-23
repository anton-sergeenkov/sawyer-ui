import cn from "classnames"

import { checkTheme } from "../../../utils"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["light", "dark"],
}

// light — белый текст (для тёмного фона), dark — тёмный текст (для светлого)
type TTheme = "light" | "dark"

interface IProps {
  // Аватар: импорт картинки или адрес. Нет — только текст
  img?: IStaticImageData | string
  title: string
  subtitle?: string
  theme?: TTheme
  className?: string
}

// Аватар с именем и подписью, например автор сайта в футере
const UiProfile: React.FC<IProps> = (props) => {
  const { img, title, subtitle, theme = "dark", className } = props

  const src = typeof img === "string" ? img : img?.src

  return (
    <div className={cn(styles.container, checkTheme(theme, styles), className)}>
      {src && (
        <img
          className={styles.avatar}
          src={src}
          alt=""
          width={48}
          height={48}
        />
      )}
      <div className={styles.text}>
        <div className={styles.title}>{title}</div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      </div>
    </div>
  )
}

export default UiProfile

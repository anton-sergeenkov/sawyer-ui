import cn from "classnames"

import { checkTheme } from "../../../utils"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/persona/

export const options = {
  theme: ["light", "dark"],
}

// light — белый текст (для тёмного фона), dark — тёмный текст (для светлого)
type TTheme = "light" | "dark"

interface IProps {
  // Аватар: импорт картинки или адрес. Нет — только текст
  src?: IStaticImageData | string
  // Имя
  name: string
  // Подпись под именем, например должность
  secondaryText?: string
  theme?: TTheme
  className?: string
}

// Аватар с именем и подписью, например автор сайта в футере
const UiProfile: React.FC<IProps> = (props) => {
  const { src, name, secondaryText, theme = "dark", className } = props

  return (
    <div className={cn(styles.container, checkTheme(theme, styles), className)}>
      {src && (
        <img
          className={styles.avatar}
          src={typeof src === "string" ? src : src.src}
          alt=""
          width={48}
          height={48}
        />
      )}
      <div className={styles.text}>
        <div className={styles.name}>{name}</div>
        {secondaryText && (
          <div className={styles.secondaryText}>{secondaryText}</div>
        )}
      </div>
    </div>
  )
}

export default UiProfile

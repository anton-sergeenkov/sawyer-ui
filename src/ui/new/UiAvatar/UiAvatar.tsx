import cn from "classnames"
import UiBadge from "../../basic/UiBadge"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

interface IProps {
  img: IStaticImageData | string
  alt?: string
  // Подпись плашки у фото (UiBadge). Нет — фото без плашки
  badge?: React.ReactNode
  // Иконка плашки, например <Code /> из @phosphor-icons/react
  badgeIcon?: React.ReactNode
  className?: string
}

// Круглое фото в пунктирном кольце, с плашкой у нижнего края
const UiAvatar: React.FC<IProps> = (props) => {
  const { img, alt = "", badge, badgeIcon, className } = props

  const src = typeof img === "string" ? img : img.src

  return (
    <div className={cn(styles.container, className)}>
      <img className={styles.img} src={src} alt={alt} />

      {badge && (
        <UiBadge
          className={styles.badge}
          variant="white"
          leftSection={badgeIcon}
        >
          {badge}
        </UiBadge>
      )}
    </div>
  )
}

export default UiAvatar

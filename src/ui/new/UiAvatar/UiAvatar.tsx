import cn from "classnames"
import UiIconBadge from "../UiIconBadge"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

interface IProps {
  img: IStaticImageData | string
  alt?: string
  // Подпись плашки у фото (UiIconBadge). Нет — фото без плашки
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
        <UiIconBadge className={styles.badge} icon={badgeIcon}>
          {badge}
        </UiIconBadge>
      )}
    </div>
  )
}

export default UiAvatar

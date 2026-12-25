import cn from "classnames"
import UiBadge from "../../data-display/UiBadge"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/avatar/

interface IProps {
  // Фото: импорт картинки или адрес
  src: IStaticImageData | string
  alt?: string
  // Подпись плашки у фото (UiBadge). Нет — фото без плашки
  badge?: React.ReactNode
  // Иконка плашки, например <Code /> из @phosphor-icons/react
  badgeIcon?: React.ReactNode
  className?: string
}

// Круглое фото в пунктирном кольце, с плашкой у нижнего края
const UiAvatar: React.FC<IProps> = (props) => {
  const { src, alt = "", badge, badgeIcon, className } = props

  return (
    <div className={cn(styles.container, className)}>
      <img
        className={styles.img}
        src={typeof src === "string" ? src : src.src}
        alt={alt}
      />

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

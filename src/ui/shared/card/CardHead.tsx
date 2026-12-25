import cn from "classnames"

import styles from "./card.module.css"

interface IProps {
  title: string
  icon?: React.ReactNode
  // Размер и цвет заголовка
  titleClassName?: string
}

// Верх карточки: иконка в светлом квадрате и заголовок
const CardHead: React.FC<IProps> = (props) => {
  const { title, icon, titleClassName } = props

  return (
    <div className={styles.head}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <h3 className={cn(styles.title, titleClassName)}>{title}</h3>
    </div>
  )
}

export default CardHead

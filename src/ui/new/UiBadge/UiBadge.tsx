import cn from "classnames"

import styles from "./styles.module.css"

interface IProps {
  className?: string
  children: React.ReactNode
  // Точка акцентного цвета перед текстом
  isDot?: boolean
}

// Бейдж-пилюля с короткой подписью, например роль над заголовком
const UiBadge: React.FC<IProps> = (props) => {
  const { className, children, isDot = true } = props

  return (
    <span className={cn(styles.container, className)}>
      {isDot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  )
}

export default UiBadge

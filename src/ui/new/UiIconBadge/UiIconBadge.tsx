import cn from "classnames"

import styles from "./styles.module.css"

interface IProps {
  className?: string
  children: React.ReactNode
  // Иконка перед текстом, например <Code /> из @phosphor-icons/react
  icon?: React.ReactNode
}

// Плашка с иконкой и короткой подписью: белая, с мягкой тенью
const UiIconBadge: React.FC<IProps> = (props) => {
  const { className, children, icon = null } = props

  return (
    <span className={cn(styles.container, className)}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}

export default UiIconBadge

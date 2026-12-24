import cn from "classnames"
import { ArrowRight } from "@phosphor-icons/react"

import { useNavigation } from "../../../provider/UiProvider"

import styles from "./styles.module.css"

export interface IUiSectionTitleAction {
  title: string
  href: string
}

interface IProps {
  // Надзаголовок: короткое слово капсом над заголовком
  eyebrow?: string
  title: string
  description?: string
  // Ссылка справа от заголовка, например на страницу со всем стеком
  action?: IUiSectionTitleAction
  className?: string
}

// Заголовок секции: надзаголовок, заголовок, описание и необязательная ссылка
const UiSectionTitle: React.FC<IProps> = (props) => {
  const { eyebrow, title, description, action, className } = props

  const { linkComponent: Link } = useNavigation()

  return (
    <div className={cn(styles.container, className)}>
      <div>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      {action && (
        <Link className={styles.action} href={action.href}>
          {action.title}
          <ArrowRight className={styles.actionIcon} />
        </Link>
      )}
    </div>
  )
}

export default UiSectionTitle

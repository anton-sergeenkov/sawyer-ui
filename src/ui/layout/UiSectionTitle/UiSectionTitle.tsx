import cn from "classnames"
import { ArrowRight } from "@phosphor-icons/react"
import type { TitleOrder } from "@mantine/core"

import { useNavigation } from "../../../provider/UiProvider"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/title/

export interface IUiSectionTitleAction {
  label: string
  href: string
}

interface IProps {
  // Надзаголовок: короткое слово капсом над заголовком
  eyebrow?: string
  title: string
  description?: string
  // Уровень заголовка: 1 — h1, заголовок всей страницы, 2 — h2 и т.д.
  // На размер шрифта не влияет
  order?: TitleOrder
  // Ссылка справа от заголовка, например на страницу со всем стеком
  action?: IUiSectionTitleAction
  className?: string
}

// Заголовок секции: надзаголовок, заголовок, описание и необязательная ссылка
const UiSectionTitle: React.FC<IProps> = (props) => {
  const { eyebrow, title, description, order = 2, action, className } = props

  const { linkComponent: Link } = useNavigation()

  const Heading = `h${order}` as const

  return (
    <div className={cn(styles.container, className)}>
      <div>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <Heading className={styles.title}>{title}</Heading>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      {action && (
        <Link className={styles.action} href={action.href}>
          {action.label}
          <ArrowRight className={styles.actionIcon} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export default UiSectionTitle

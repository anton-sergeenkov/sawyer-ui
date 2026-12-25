import cn from "classnames"

import { CardHead, cardClassName } from "../../shared/card"

import styles from "./styles.module.css"

export interface IUiListCardsItem {
  title: string
  // Иконка у заголовка, например <Lightning /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Пункты списка
  items: string[]
}

interface IProps {
  data: IUiListCardsItem[]
  className?: string
}

// Карточки в две колонки «газетой»: иконка и заголовок, под ними — список
const UiListCards: React.FC<IProps> = (props) => {
  const { data, className } = props

  return (
    <div className={cn(styles.container, className)}>
      {data.map((element, index) => (
        <article className={cn(styles.card, cardClassName)} key={index}>
          <CardHead
            title={element.title}
            icon={element.icon}
            titleClassName={styles.title}
          />

          <ul className={styles.items}>
            {element.items.map((item, itemIndex) => (
              <li className={styles.item} key={itemIndex}>
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export default UiListCards

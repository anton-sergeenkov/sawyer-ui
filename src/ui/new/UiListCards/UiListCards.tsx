import cn from "classnames"

import styles from "./styles.module.css"

export interface IUiListCardsItem {
  title: string
  // Иконка у заголовка, например <Lightning /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Пункты списка
  items: string[]
}

interface IProps {
  list: IUiListCardsItem[]
  className?: string
}

// Карточки в две колонки «газетой»: иконка и заголовок, под ними — список
const UiListCards: React.FC<IProps> = (props) => {
  const { list, className } = props

  return (
    <div className={cn(styles.container, className)}>
      {list.map((element, index) => (
        <article className={styles.card} key={index}>
          <div className={styles.head}>
            {element.icon && (
              <span className={styles.icon} aria-hidden="true">
                {element.icon}
              </span>
            )}
            <h3 className={styles.title}>{element.title}</h3>
          </div>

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

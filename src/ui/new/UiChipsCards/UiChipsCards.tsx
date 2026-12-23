import cn from "classnames"

import UiChips from "../../basic/UiChips"

import styles from "./styles.module.css"

export interface IUiChipsCardsItem {
  title: string
  // Иконка у заголовка, например <Browser /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Подписи плашек UiChips
  items: string[]
}

interface IProps {
  list: IUiChipsCardsItem[]
  className?: string
}

// Сетка карточек: иконка и заголовок, под ними — плашки UiChips
const UiChipsCards: React.FC<IProps> = (props) => {
  const { list, className } = props

  return (
    <ul className={cn(styles.container, className)}>
      {list.map((element, index) => (
        <li className={styles.card} key={index}>
          <div className={styles.head}>
            {element.icon && (
              <span className={styles.icon} aria-hidden="true">
                {element.icon}
              </span>
            )}
            <h3 className={styles.title}>{element.title}</h3>
          </div>
          <div className={styles.chips}>
            <UiChips items={element.items} />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default UiChipsCards

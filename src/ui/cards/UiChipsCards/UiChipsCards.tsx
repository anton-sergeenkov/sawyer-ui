import cn from "classnames"

import UiBadge from "../../data-display/UiBadge"
import { CardHead, cardClassName } from "../../shared/card"

import styles from "./styles.module.css"

export interface IUiChipsCardsItem {
  title: string
  // Иконка у заголовка, например <Browser /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Подписи плашек UiBadge
  items: string[]
}

interface IProps {
  data: IUiChipsCardsItem[]
  className?: string
}

// Сетка карточек: иконка и заголовок, под ними — плашки UiBadge
const UiChipsCards: React.FC<IProps> = (props) => {
  const { data, className } = props

  return (
    <ul className={cn(styles.container, className)}>
      {data.map((element, index) => (
        <li className={cn(styles.card, cardClassName)} key={index}>
          <CardHead
            title={element.title}
            icon={element.icon}
            titleClassName={styles.title}
          />
          <div className={styles.chips}>
            {element.items.map((item, itemIndex) => (
              <UiBadge key={itemIndex}>{item}</UiBadge>
            ))}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default UiChipsCards

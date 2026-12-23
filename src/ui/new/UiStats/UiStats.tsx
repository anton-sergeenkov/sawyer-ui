import cn from "classnames"

import styles from "./styles.module.css"

export interface IUiStatsItem {
  // Число: строкой, чтобы можно было «7+» или «1.5»
  value: string
  // Единица после числа, мельче и серым: years, projects
  unit?: string
  title: string
}

interface IProps {
  list: IUiStatsItem[]
  className?: string
}

// Ряд цифр с подписями, разделённых вертикальными линиями
const UiStats: React.FC<IProps> = (props) => {
  const { list, className } = props

  return (
    <dl className={cn(styles.container, className)}>
      {list.map((element, index) => (
        <div className={styles.item} key={index}>
          <dt className={styles.value}>
            {element.value}
            {element.unit && (
              <span className={styles.unit}>{element.unit}</span>
            )}
          </dt>
          <dd className={styles.title}>{element.title}</dd>
        </div>
      ))}
    </dl>
  )
}

export default UiStats

import cn from "classnames"

import styles from "./styles.module.css"

export interface IUiStatsItem {
  // Число: строкой, чтобы можно было «7+» или «1.5»
  value: string
  // Единица после числа, мельче и серым: years, projects
  unit?: string
  // Подпись под числом
  label: string
}

interface IProps {
  data: IUiStatsItem[]
  className?: string
}

// Ряд цифр с подписями, разделённых вертикальными линиями
const UiStats: React.FC<IProps> = (props) => {
  const { data, className } = props

  return (
    <dl className={cn(styles.container, className)}>
      {data.map((element, index) => (
        <div className={styles.item} key={index}>
          <dt className={styles.value}>
            {element.value}
            {/* Пробел — чтобы скринридер читал «7 years», а не «7years».
                Неразрывный: единица остаётся в строке с числом */}
            {element.unit && (
              <span className={styles.unit}>&nbsp;{element.unit}</span>
            )}
          </dt>
          <dd className={styles.label}>{element.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export default UiStats

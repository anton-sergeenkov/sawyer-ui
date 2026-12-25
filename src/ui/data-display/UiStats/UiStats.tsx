import cn from "classnames"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/stat/

export interface IUiStatsItem {
  // Число: строкой, чтобы можно было «7+» или «1.5»
  value: string
  // Единица после числа, мельче и серым: years, projects
  suffix?: string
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
            {element.suffix && (
              <span className={styles.suffix}>&nbsp;{element.suffix}</span>
            )}
          </dt>
          <dd className={styles.label}>{element.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export default UiStats

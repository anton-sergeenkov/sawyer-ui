import cn from "classnames"
import { Tabs } from "@mantine/core"

import styles from "./styles.module.css"

// https://mantine.dev/core/tabs/

export interface IUiTabsItem {
  label: string
  content: React.ReactNode
}

interface IProps {
  data: IUiTabsItem[]
  className?: string
  // Классы внутренних элементов: panel — блок с содержимым вкладки
  classNames?: { panel?: string }
}

// Вкладки: названия в ряд над тонкой линией, выбранная подчёркнута
// акцентным цветом. Первая выбрана сразу
const UiTabs: React.FC<IProps> = (props) => {
  const { data, className, classNames } = props

  return (
    // Вкладки Mantine без его стилей: роли и переключение стрелками.
    // keepMounted={false} — на странице только содержимое выбранной вкладки
    <Tabs
      unstyled
      defaultValue="0"
      keepMounted={false}
      className={className}
      classNames={{
        list: styles.list,
        tab: styles.tab,
        panel: cn(styles.panel, classNames?.panel),
      }}
    >
      <Tabs.List>
        {data.map((element, index) => (
          <Tabs.Tab key={index} value={String(index)}>
            {element.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {data.map((element, index) => (
        <Tabs.Panel key={index} value={String(index)}>
          {element.content}
        </Tabs.Panel>
      ))}
    </Tabs>
  )
}

export default UiTabs

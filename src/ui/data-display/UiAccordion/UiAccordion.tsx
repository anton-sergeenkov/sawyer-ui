import { useState } from "react"
import cn from "classnames"
import { Accordion } from "@mantine/core"
import { CaretDown } from "@phosphor-icons/react"

import { cardClassName } from "../../shared/card"

import styles from "./styles.module.css"

// https://mantine.dev/core/accordion/

// Значение единственного пункта аккордеона
const ITEM = "item"

interface IProps {
  title: string
  children: React.ReactNode
  opened?: boolean
  className?: string
}

// Раскрывающийся блок: заголовок со стрелкой, содержимое открывается с анимацией
const UiAccordion: React.FC<IProps> = (props) => {
  const { title, children, opened = false, className } = props

  // Блок открывают и закрывают кликом по заголовку,
  // а при изменении opened состояние берётся из пропа
  const [value, setValue] = useState<string | null>(opened ? ITEM : null)
  const [prevOpened, setPrevOpened] = useState(opened)

  if (opened !== prevOpened) {
    setPrevOpened(opened)
    setValue(opened ? ITEM : null)
  }

  return (
    <Accordion
      value={value}
      onChange={setValue}
      chevron={<CaretDown weight="bold" aria-hidden="true" />}
      className={cn(cardClassName, className)}
      classNames={{
        item: styles.item,
        control: styles.control,
        label: styles.label,
        chevron: styles.chevron,
        content: styles.content,
      }}
    >
      <Accordion.Item value={ITEM}>
        <Accordion.Control>{title}</Accordion.Control>
        <Accordion.Panel>{children}</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  )
}

export default UiAccordion

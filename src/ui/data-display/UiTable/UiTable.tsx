import { useCallback, useState } from "react"
import cn from "classnames"
import { Table } from "@mantine/core"

import { cardClassName } from "../../shared/card"

import styles from "./styles.module.css"

// https://mantine.dev/core/table/

export interface IUiTableData {
  // Заголовки колонок
  head: React.ReactNode[]
  // Строки: значения ячеек в том же порядке, что и колонки
  body: React.ReactNode[][]
}

interface IProps {
  data: IUiTableData
  // Таблица на всю ширину контейнера, иначе — по содержимому
  fullWidth?: boolean
  // Текст вместо строк, когда их нет
  nothingFoundMessage?: React.ReactNode
  className?: string
}

// Таблица в белой карточке. Не помещается по ширине — прокручивается вбок
const UiTable: React.FC<IProps> = (props) => {
  const {
    data,
    fullWidth = false,
    nothingFoundMessage = "No results",
    className,
  } = props
  const { head, body } = data

  // Таблица шире карточки: карточка получает фокус по Tab,
  // чтобы её можно было прокрутить стрелками с клавиатуры
  const [isScrollable, setIsScrollable] = useState(false)

  const observeWidth = useCallback((element: HTMLDivElement) => {
    const observer = new ResizeObserver(() =>
      setIsScrollable(element.scrollWidth > element.clientWidth),
    )
    // Таблица внутри карточки — тоже: она может стать шире только от новых данных
    for (const item of [element, ...element.children]) {
      observer.observe(item)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={observeWidth}
      tabIndex={isScrollable ? 0 : undefined}
      className={cn(
        cardClassName,
        styles.container,
        fullWidth && styles.fullWidth,
        className,
      )}
    >
      <Table
        borderColor="var(--color-gray-30)"
        classNames={{ th: styles.th, td: styles.td }}
      >
        <Table.Thead>
          <Table.Tr>
            {head.map((element, index) => (
              <Table.Th key={index}>{element}</Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {body.map((row, indexRow) => (
            <Table.Tr key={indexRow}>
              {row.map((element, index) => (
                <Table.Td key={index}>{element}</Table.Td>
              ))}
            </Table.Tr>
          ))}

          {body.length === 0 && (
            <Table.Tr>
              <Table.Td className={styles.empty} colSpan={head.length}>
                {nothingFoundMessage}
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </div>
  )
}

export default UiTable

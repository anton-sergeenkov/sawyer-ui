import { useMemo } from "react"
import cn from "classnames"

import { MODULE, getQrPaths } from "./utils/getQrPaths"

import styles from "./styles.module.css"

interface IProps {
  // Что записать в код: адрес страницы или любой текст
  value: string
  // Иконка в центре, например <GithubLogo /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Наименьшая сетка кода в модулях по стороне, например 37. Одинаковая
  // у нескольких кодов — точки и метки в углах одного размера
  minModules?: number
  // Описание для скринридера. Нет — «QR code: <value>»
  alt?: string
  className?: string
}

// QR-код рисуется по адресу: точки, скруглённые метки в углах, иконка в центре.
// Кодирует пакет uqr, код работает без внешних сервисов и не истекает
const UiQrCode: React.FC<IProps> = (props) => {
  const {
    value,
    icon,
    minModules,
    alt = `QR code: ${value}`,
    className,
  } = props

  const isIcon = !!icon
  const { size, iconSize, dots, eyes } = useMemo(
    () => getQrPaths(value, isIcon, minModules),
    [value, isIcon, minModules],
  )

  // Зазор между иконкой и точками — чуть больше половины модуля с каждой стороны
  const iconFont = iconSize - MODULE * 1.2
  const iconOffset = (size - iconFont) / 2

  return (
    <svg
      className={cn(styles.container, className)}
      viewBox={`0 0 ${size} ${size}`}
      fill="currentColor"
      role="img"
      aria-label={alt}
    >
      <path d={dots} />
      <path d={eyes} fillRule="evenodd" />
      {isIcon && (
        // Иконка Phosphor — 1em: размер задаёт fontSize в единицах viewBox
        <g
          transform={`translate(${iconOffset} ${iconOffset})`}
          style={{ fontSize: `${iconFont}px` }}
        >
          {icon}
        </g>
      )}
    </svg>
  )
}

export default UiQrCode

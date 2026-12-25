import { useMemo } from "react"
import cn from "classnames"

import { MODULE, getQrPaths } from "./utils/getQrPaths"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/qr-code/

interface IProps {
  // Что записать в код: адрес страницы или любой текст
  value: string
  // Логотип в центре: иконка, например <GithubLogo /> из @phosphor-icons/react
  logo?: React.ReactNode
  // Наименьшая сетка кода в модулях по стороне, например 37. Одинаковая
  // у нескольких кодов — точки и метки в углах одного размера
  minModules?: number
  // Описание для скринридера. Нет — «QR code: <value>»
  alt?: string
  className?: string
}

// QR-код рисуется по адресу: точки, скруглённые метки в углах, логотип в центре.
// Кодирует пакет uqr, код работает без внешних сервисов и не истекает
const UiQrCode: React.FC<IProps> = (props) => {
  const {
    value,
    logo,
    minModules,
    alt = `QR code: ${value}`,
    className,
  } = props

  const isLogo = !!logo
  const { size, logoSize, dots, eyes } = useMemo(
    () => getQrPaths(value, isLogo, minModules),
    [value, isLogo, minModules],
  )

  // Зазор между логотипом и точками — чуть больше половины модуля с каждой стороны
  const logoFont = logoSize - MODULE * 1.2
  const logoOffset = (size - logoFont) / 2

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
      {isLogo && (
        // Иконка Phosphor — 1em: размер задаёт fontSize в единицах viewBox
        <g
          transform={`translate(${logoOffset} ${logoOffset})`}
          style={{ fontSize: `${logoFont}px` }}
        >
          {logo}
        </g>
      )}
    </svg>
  )
}

export default UiQrCode

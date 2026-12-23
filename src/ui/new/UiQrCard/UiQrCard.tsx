import cn from "classnames"
import { ArrowUpRight } from "@phosphor-icons/react"

import UiQrCode from "../UiQrCode"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export interface IUiQrCardLink {
  title: string
  href: string
}

interface IProps {
  title: string
  // Иконка у заголовка, например <GithubLogo /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Адрес для QR-кода: код рисует UiQrCode, в центре — icon
  value?: string
  // Наименьшая сетка кода в модулях по стороне, например 37. Одинаковая
  // у всех карточек ряда — точки и метки в углах одного размера
  minModules?: number
  // Или готовая картинка кода: импорт или адрес файла. Если задана, value не нужен
  img?: IStaticImageData | string
  // Описание кода для скринридера. Нет — «QR code: <title>»
  alt?: string
  // Ссылка под кодом, например на профиль
  link?: IUiQrCardLink
  className?: string
}

// Карточка с QR-кодом: иконка и заголовок, код, под ним — ссылка
const UiQrCard: React.FC<IProps> = (props) => {
  const {
    title,
    icon,
    value,
    minModules,
    img,
    alt = `QR code: ${title}`,
    link,
    className,
  } = props

  const src = typeof img === "string" ? img : img?.src

  return (
    <article className={cn(styles.container, className)}>
      <div className={styles.head}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <h3 className={styles.title}>{title}</h3>
      </div>

      {src ? (
        <img className={styles.qr} src={src} alt={alt} />
      ) : (
        value && (
          <UiQrCode
            className={styles.qr}
            value={value}
            icon={icon}
            minModules={minModules}
            alt={alt}
          />
        )
      )}

      {link && (
        <a
          className={styles.link}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          <span className={styles.linkTitle}>{link.title}</span>
          <ArrowUpRight className={styles.arrow} aria-hidden="true" />
        </a>
      )}
    </article>
  )
}

export default UiQrCard

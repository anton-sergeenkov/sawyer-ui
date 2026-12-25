import cn from "classnames"
import { ArrowUpRight } from "@phosphor-icons/react"

import UiQrCode from "../UiQrCode"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export interface IUiQrCardLink {
  label: string
  href: string
}

interface IProps {
  // Нет — карточка без верхней строки: ни заголовка, ни иконки рядом с ним
  title?: string
  // Иконка у заголовка, она же — логотип в центре кода, например
  // <GithubLogo /> из @phosphor-icons/react
  icon?: React.ReactNode
  // Адрес для QR-кода: код рисует UiQrCode, в центре — icon
  value?: string
  // Наименьшая сетка кода в модулях по стороне, например 37. Одинаковая
  // у всех карточек ряда — точки и метки в углах одного размера
  minModules?: number
  // Или готовая картинка кода: импорт или адрес файла. Если задана, value не нужен
  src?: IStaticImageData | string
  // Описание кода для скринридера. Нет — «QR code: <title>», без title — <value>
  alt?: string
  // Ссылка под кодом, например на профиль
  link?: IUiQrCardLink
  className?: string
}

// Карточка с QR-кодом: иконка и заголовок, код, под ним — ссылка.
// Обязателен только код, заголовок и ссылку можно не передавать
const UiQrCard: React.FC<IProps> = (props) => {
  const {
    title,
    icon,
    value,
    minModules,
    src,
    alt = ["QR code", title || value].filter(Boolean).join(": "),
    link,
    className,
  } = props

  const image = typeof src === "string" ? src : src?.src

  return (
    <article className={cn(styles.container, className)}>
      {title && (
        <div className={styles.head}>
          {icon && (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          )}
          <h3 className={styles.title}>{title}</h3>
        </div>
      )}

      {image ? (
        <img className={styles.qr} src={image} alt={alt} />
      ) : (
        value && (
          <UiQrCode
            className={styles.qr}
            value={value}
            logo={icon}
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
          <span className={styles.linkTitle}>{link.label}</span>
          <ArrowUpRight className={styles.arrow} aria-hidden="true" />
        </a>
      )}
    </article>
  )
}

export default UiQrCard

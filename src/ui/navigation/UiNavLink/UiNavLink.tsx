import cn from "classnames"
import { ArrowUpRight } from "@phosphor-icons/react"

import { useNavigation } from "../../../provider/UiProvider"
import type { IMenuItem } from "../../../types/common"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/nav-link/

interface IProps extends IMenuItem {
  // Открыть в новой вкладке. Нужен для файлов сайта, например /cv.pdf:
  // по адресу их не отличить от страниц
  target?: "_blank"
  className?: string
}

// Адрес другого сайта: https://example.com или //example.com
const checkIsExternal = (href: string) => /^(https?:)?\/\//i.test(href)

// Раздел страницы (#about) или адрес со схемой: mailto:, tel:
const checkIsPlain = (href: string) => /^(#|[a-z][a-z\d+.-]*:)/i.test(href)

// Пункт меню — ссылка. Вид ссылки определяется по адресу:
// /stack/ — страница сайта, #about — раздел страницы, https://… — другой сайт
const UiNavLink: React.FC<IProps> = (props) => {
  const { label, href, disabled, target, className } = props

  const { linkComponent: Link, pathname } = useNavigation()

  const classLink = cn(styles.link, className)

  // У отключённого пункта нет href, поэтому по нему нельзя перейти
  if (disabled) {
    return (
      <a className={classLink} role="link" aria-disabled="true">
        {label}
      </a>
    )
  }

  const isExternal = checkIsExternal(href)

  // Другой сайт или файл — в новой вкладке. Стрелка ↗ — только у другого сайта
  if (target || isExternal) {
    return (
      <a className={classLink} href={href} target="_blank" rel="noreferrer">
        {label}
        {isExternal && (
          <ArrowUpRight className={styles.icon} aria-hidden="true" />
        )}
      </a>
    )
  }

  // Раздел страницы, mailto: и tel: — обычная ссылка, без роутера
  if (checkIsPlain(href)) {
    return (
      <a className={classLink} href={href}>
        {label}
      </a>
    )
  }

  // Страница сайта: ссылка роутера приложения, текущая выделена цветом
  return (
    <Link
      className={classLink}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
    >
      {label}
    </Link>
  )
}

export default UiNavLink

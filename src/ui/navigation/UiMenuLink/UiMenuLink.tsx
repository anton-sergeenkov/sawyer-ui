import cn from "classnames"

import { useNavigation } from "../../../provider/UiProvider"
import type { IMenuItem } from "../../../types/common"

import styles from "./styles.module.css"

interface IProps {
  item: IMenuItem
  // Открыть в новой вкладке. Нужен для файлов сайта, например /cv.pdf:
  // по адресу их не отличить от страниц
  target?: "_blank"
  className?: string
}

// Адрес другого сайта: https://example.com или //example.com
const checkIsExternal = (path: string) => /^(https?:)?\/\//i.test(path)

// Раздел страницы (#about) или адрес со схемой: mailto:, tel:
const checkIsPlain = (path: string) => /^(#|[a-z][a-z\d+.-]*:)/i.test(path)

// Пункт меню — ссылка. Вид ссылки определяется по адресу:
// /stack/ — страница сайта, #about — раздел страницы, https://… — другой сайт
const UiMenuLink: React.FC<IProps> = (props) => {
  const { item, target, className } = props

  const { linkComponent: Link, pathname } = useNavigation()

  const classLink = cn(styles.link, className)

  // У отключённого пункта нет href, поэтому по нему нельзя перейти
  if (item.disabled) {
    return (
      <a className={classLink} role="link" aria-disabled="true">
        {item.title}
      </a>
    )
  }

  // Другой сайт или файл — в новой вкладке
  if (target || checkIsExternal(item.path)) {
    return (
      <a
        className={classLink}
        href={item.path}
        target="_blank"
        rel="noreferrer"
      >
        {item.title}
      </a>
    )
  }

  // Раздел страницы, mailto: и tel: — обычная ссылка, без роутера
  if (checkIsPlain(item.path)) {
    return (
      <a className={classLink} href={item.path}>
        {item.title}
      </a>
    )
  }

  // Страница сайта: ссылка роутера приложения, текущая выделена цветом
  return (
    <Link
      className={classLink}
      href={item.path}
      aria-current={pathname === item.path ? "page" : undefined}
    >
      {item.title}
    </Link>
  )
}

export default UiMenuLink

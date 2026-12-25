import cn from "classnames"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/app-shell/. Там шапка и футер —
// вложенные компоненты, у нас — пропсы header и footer

// Остальные атрибуты <div> (id, ref, aria-* и т.п.) передаются странице
interface IProps extends React.ComponentPropsWithRef<"div"> {
  // Содержимое страницы, внутри <main>
  children: React.ReactNode
  // Шапка, например UiHeader
  header?: React.ReactNode
  // Футер, например UiFooter
  footer?: React.ReactNode
}

// Страница сайта: шапка, содержимое и футер, прижатый к низу окна
const UiPage: React.FC<IProps> = (props) => {
  const { children, header, footer, className, ...attributes } = props

  return (
    <div {...attributes} className={cn(styles.wrapper, className)}>
      {header}
      <main className={styles.main}>{children}</main>
      {footer}
    </div>
  )
}

export default UiPage

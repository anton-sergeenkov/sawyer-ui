import cn from "classnames"

import UiSection from "../UiSection"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/app-shell/ (AppShell.Header)

// Остальные атрибуты <header> (id, ref, aria-* и т.п.) передаются шапке
interface IProps extends React.ComponentPropsWithRef<"header"> {
  children: React.ReactNode
  // Содержимое на всю ширину экрана, без ограничения 1150px
  fluid?: boolean
}

// Шапка сайта: пункты меню (список ul) в ряд, по ширине контента
const UiHeader: React.FC<IProps> = (props) => {
  const { children, fluid = false, className, ...attributes } = props

  return (
    <header {...attributes} className={cn(styles.wrapper, className)}>
      <UiSection fluid={fluid} withPaddingY={false}>
        <div className={styles.container}>{children}</div>
      </UiSection>
    </header>
  )
}

export default UiHeader

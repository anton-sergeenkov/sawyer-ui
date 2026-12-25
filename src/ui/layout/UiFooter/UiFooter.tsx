import cn from "classnames"

import UiSection from "../UiSection"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/app-shell/ (AppShell.Footer)

// Остальные атрибуты <footer> (id, ref, aria-* и т.п.) передаются футеру
interface IProps extends React.ComponentPropsWithRef<"footer"> {
  children: React.ReactNode
  // Содержимое на всю ширину экрана, без ограничения 1150px
  fluid?: boolean
}

// Футер сайта: элементы в ряд, первый слева, последний справа
const UiFooter: React.FC<IProps> = (props) => {
  const { children, fluid = false, className, ...attributes } = props

  return (
    <footer {...attributes} className={cn(styles.wrapper, className)}>
      <UiSection fluid={fluid} withPaddingY={false}>
        <div className={styles.container}>{children}</div>
      </UiSection>
    </footer>
  )
}

export default UiFooter

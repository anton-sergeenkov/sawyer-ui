import cn from "classnames"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/paper/

// Остальные атрибуты <div> (id, ref, aria-* и т.п.) передаются блоку
interface IProps extends React.ComponentPropsWithRef<"div"> {
  children: React.ReactNode
  withPadding?: boolean
  withShadow?: boolean
}

// Белый блок со скруглением для любого содержимого
const UiPaper: React.FC<IProps> = (props) => {
  const {
    children,
    withPadding = true,
    withShadow = false,
    className,
    ...attributes
  } = props

  return (
    <div
      {...attributes}
      className={cn(
        styles.container,
        withPadding && styles.containerPadding,
        withShadow && styles.containerShadow,
        className,
      )}
    >
      {children}
    </div>
  )
}

export default UiPaper

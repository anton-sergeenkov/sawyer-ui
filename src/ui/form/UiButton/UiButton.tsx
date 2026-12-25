import cn from "classnames"

import {
  PILL_DEFAULTS,
  getPillClassName,
  pillIconClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillVariant } from "../../shared/pill"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/button/

export const options = {
  size: pillOptions.size,
  variant: ["filled", "outline"],
}

// filled — тёмная заливка, outline — тёмная рамка
type TVariant = Extract<TPillVariant, "filled" | "outline">

// Остальные атрибуты <button> (onClick, ref, id, aria-* и т.п.) передаются кнопке:
// так её можно сделать целью выпадающего меню (Menu.Target из Mantine)
interface IProps extends React.ComponentPropsWithRef<"button"> {
  children: React.ReactNode
  // Вид кнопки — общий с UiLinkButton и UiNavDropdown (см. ui/shared/pill)
  size?: TPillSize
  variant?: TVariant
  // Иконки слева и справа от текста, например <DownloadSimple />
  leftSection?: React.ReactNode
  rightSection?: React.ReactNode
}

// Кнопка-пилюля для действий на странице. Ссылка в таком же виде — UiLinkButton
const UiButton: React.FC<IProps> = (props) => {
  const {
    className,
    children,
    size = PILL_DEFAULTS.size,
    variant = "filled",
    leftSection = null,
    rightSection = null,
    type = "button",
    ...attributes
  } = props

  return (
    <button
      {...attributes}
      type={type}
      className={cn(
        getPillClassName({ size, variant, theme: "dark" }),
        className,
      )}
    >
      {leftSection && <span className={pillIconClassName}>{leftSection}</span>}
      <span className={styles.label}>{children}</span>
      {rightSection && (
        <span className={pillIconClassName}>{rightSection}</span>
      )}
    </button>
  )
}

export default UiButton

import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/container/

export const options = {
  theme: ["blue-white", "blue-violet", "blue-violet-darker", "green-yellow"],
}

export type TTheme =
  "blue-white" | "blue-violet" | "blue-violet-darker" | "green-yellow"

// Остальные атрибуты <div> (id, ref, aria-* и т.п.) передаются секции
interface IProps extends React.ComponentPropsWithRef<"div"> {
  children: React.ReactNode
  // Фон на всю ширину экрана; без темы секция прозрачная
  theme?: TTheme
  // Содержимое на всю ширину экрана, без ограничения 1150px
  fluid?: boolean
  // Отступы по бокам
  withPaddingX?: boolean
  // Отступы сверху и снизу
  withPaddingY?: boolean
}

// Секция страницы: содержимое по центру, фон — на всю ширину экрана
const UiSection: React.FC<IProps> = (props) => {
  const {
    children,
    theme,
    fluid = false,
    withPaddingX = true,
    withPaddingY = true,
    className,
    ...attributes
  } = props

  return (
    <div {...attributes} className={cn(checkTheme(theme, styles), className)}>
      <div
        className={cn(
          !fluid && styles.sectionMaxWidth,
          withPaddingX && styles.sectionPaddingX,
          withPaddingY && styles.sectionPaddingY,
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default UiSection

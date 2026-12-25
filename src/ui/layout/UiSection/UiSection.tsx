import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// Аналог в Mantine: https://mantine.dev/core/container/

export const options = {
  component: ["div", "section"],
  theme: [
    "blue-gray",
    "blue-white",
    "blue-violet",
    "blue-violet-darker",
    "green-yellow",
  ],
}

type TComponent = "div" | "section"

type TTheme =
  | "blue-gray"
  | "blue-white"
  | "blue-violet"
  | "blue-violet-darker"
  | "green-yellow"

// Остальные атрибуты (id, ref, aria-* и т.п.) передаются секции
interface IProps extends React.ComponentPropsWithRef<"section"> {
  children: React.ReactNode
  // HTML-тег
  component?: TComponent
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
    component = "div",
    theme,
    fluid = false,
    withPaddingX = true,
    withPaddingY = true,
    className,
    ...attributes
  } = props

  // Для TypeScript тег один: у <div> и <section> разный тип ref
  const Component = component as "section"

  return (
    <Component
      {...attributes}
      className={cn(checkTheme(theme, styles), className)}
    >
      <div
        className={cn(
          !fluid && styles.sectionMaxWidth,
          withPaddingX && styles.sectionPaddingX,
          withPaddingY && styles.sectionPaddingY,
        )}
      >
        {children}
      </div>
    </Component>
  )
}

export default UiSection

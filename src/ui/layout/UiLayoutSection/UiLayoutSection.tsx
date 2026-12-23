import cn from "classnames"
import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

export const options = {
  theme: ["basic", "header-footer"],
  background: [
    "blue-white",
    "blue-violet",
    "blue-violet-darker",
    "green-yellow",
  ],
}

type TTheme = "basic" | "header-footer"
export type TBackground =
  "blue-white" | "blue-violet" | "blue-violet-darker" | "green-yellow"

interface IProps {
  theme?: TTheme
  // Фон на всю ширину экрана; без него секция прозрачная
  background?: TBackground
  className?: string
  children: React.ReactNode
  isSpacingX?: boolean
  isSpacingY?: boolean
  fullWidth?: boolean
}

const UiLayoutSection: React.FC<IProps> = (props) => {
  const {
    theme = "basic",
    background,
    className,
    children,
    isSpacingX = true,
    isSpacingY = true,
    fullWidth = false,
  } = props

  const stylesTheme = checkTheme(theme, styles)

  return (
    <div
      className={cn(
        styles.wrapper,
        background && styles[`background--${background}`],
        className,
      )}
    >
      <div
        className={cn(
          !fullWidth && styles.sectionMaxWidth,
          isSpacingX && styles.sectionPaddingX,
          isSpacingY && styles.sectionPaddingY,
          stylesTheme,
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default UiLayoutSection

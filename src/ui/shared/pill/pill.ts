import cn from "classnames"

import { checkTheme } from "../../../utils"

import styles from "./pill.module.css"

// Общий вид кнопки-пилюли: UiButton и кнопка UiNavDropdown.
// Размеры, варианты и темы задаются здесь, чтобы компоненты выглядели одинаково

export const pillOptions = {
  size: ["xs", "sm", "md"],
  variant: ["filled", "outline", "subtle"],
  theme: ["light", "dark", "blue"],
}

// xs — 32px, sm — 36px, md — 48px
export type TPillSize = "xs" | "sm" | "md"
// filled — заливка, outline — рамка, subtle — без фона, фон только при наведении
export type TPillVariant = "filled" | "outline" | "subtle"
// light — светлая кнопка (для тёмного фона), dark — тёмная (для светлого),
// blue — синяя, акцентный цвет (для светлого)
export type TPillTheme = "light" | "dark" | "blue"

export interface IPillProps {
  size: TPillSize
  variant: TPillVariant
  theme: TPillTheme
}

export const PILL_DEFAULTS: IPillProps = {
  size: "md",
  variant: "filled",
  theme: "dark",
}

// Размер шрифта кнопки. Отдельно — для текста рядом с кнопкой (пункты UiNavDropdown)
export const getPillFontClassName = (size: TPillSize): string =>
  styles[`font--${size}`]

export const getPillClassName = (props: IPillProps): string => {
  const { size, variant, theme } = props

  return cn(
    styles.pill,
    styles[`size--${size}`],
    getPillFontClassName(size),
    styles[`variant--${variant}`],
    checkTheme(theme, styles),
  )
}

// Обёртка иконки: размер иконки зависит от размера кнопки
export const pillIconClassName = styles.icon

// Обёртка текста: длинный обрезается многоточием
export const pillLabelClassName = styles.label

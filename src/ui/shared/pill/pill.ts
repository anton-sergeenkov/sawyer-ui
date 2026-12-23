import cn from "classnames"

import { checkTheme } from "../../../utils"

import styles from "./pill.module.css"

// Общий вид кнопки-пилюли: UiLinkButton и кнопка UiMenuDropdown.
// Размеры, варианты и темы задаются здесь, чтобы компоненты выглядели одинаково

export const pillOptions = {
  size: ["sm", "md"],
  variant: ["filled", "outline"],
  theme: ["light", "dark", "blue"],
}

// sm — 36px, md — 48px
export type TPillSize = "sm" | "md"
// filled — заливка, outline — рамка
export type TPillVariant = "filled" | "outline"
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

export const getPillClassName = (props: IPillProps): string => {
  const { size, variant, theme } = props

  return cn(
    styles.pill,
    styles[`size--${size}`],
    styles[`variant--${variant}`],
    checkTheme(theme, styles),
  )
}

// Обёртка иконки: размер иконки зависит от размера кнопки
export const pillIconClassName = styles.icon

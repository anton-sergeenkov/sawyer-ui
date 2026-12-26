import { SegmentedControl } from "@mantine/core"

import styles from "./styles.module.css"

// https://mantine.dev/core/segmented-control/

export const options = {
  size: ["xs", "sm", "md", "lg", "xl"],
}

type TSize = "xs" | "sm" | "md" | "lg" | "xl"

export interface IUiSegmentedControlItem {
  value: string
  label: string
}

interface IProps {
  data: IUiSegmentedControlItem[]
  // value выбранного пункта
  value: string
  onChange: (value: string) => void
  // Размер шрифта и отступы пунктов — как в Mantine
  size?: TSize
  // Название переключателя для скринридера
  "aria-label"?: string
  className?: string
}

// Переключатель: пункты в ряд на светлой дорожке, выбранный — на тёмной плашке.
// При выборе плашка плавно переезжает
const UiSegmentedControl: React.FC<IProps> = (props) => {
  const {
    data,
    value,
    onChange,
    size = "sm",
    "aria-label": ariaLabel,
    className,
  } = props

  return (
    <SegmentedControl
      aria-label={ariaLabel}
      data={data}
      value={value}
      onChange={onChange}
      size={size}
      withItemsBorders={false}
      className={className}
      classNames={{
        root: styles.root,
        control: styles.control,
        label: styles.label,
        indicator: styles.indicator,
      }}
    />
  )
}

export default UiSegmentedControl

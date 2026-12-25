import styles from "./field.module.css"

// Общий вид и общие пропсы полей формы: UiInput и UiSelect

export const fieldOptions = {
  size: ["sm", "md"],
}

// Высота как у UiButton: sm — 36px, md — 48px
export type TFieldSize = "sm" | "md"

export interface IFieldProps {
  className?: string
  // Подпись над полем
  label?: string
  // Подсказка в пустом поле
  placeholder?: string
  // Имя поля при отправке формы
  name?: string
  size?: TFieldSize
  // Текст ошибки под полем, рамка становится красной
  error?: React.ReactNode
  disabled?: boolean
  // Поле занимает свободное место в строке (flex: 1)
  grow?: boolean
}

// Пропсы полей Mantine: TextInput, Textarea, Select
export const getFieldProps = (props: IFieldProps) => {
  const {
    className,
    label,
    placeholder,
    name,
    size = "md",
    error,
    disabled = false,
    grow = false,
  } = props

  return {
    className,
    classNames: {
      root: styles.root,
      label: styles.label,
      wrapper: styles.wrapper,
      input: styles.input,
      section: styles.section,
      error: styles.error,
    },
    label,
    placeholder,
    // Без подписи имя поля для скринридеров — подсказка
    "aria-label": label ? undefined : placeholder,
    name,
    size,
    error,
    disabled,
    flex: grow ? 1 : undefined,
  }
}

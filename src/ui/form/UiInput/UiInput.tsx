import { useRef } from "react"
import { CloseButton, TextInput, Textarea } from "@mantine/core"

import { fieldOptions, getFieldProps } from "../../shared/field"
import type { IFieldProps } from "../../shared/field"

import styles from "./styles.module.css"

// https://mantine.dev/core/text-input/
// https://mantine.dev/core/textarea/

export const options = {
  ...fieldOptions,
}

// Общие пропсы с UiSelect — в ui/shared/field
interface IProps extends IFieldProps {
  value: string
  // Приходит само значение, а не событие: так же у onChange в UiSelect
  onChange: (value: string) => void
  type?: React.HTMLInputTypeAttribute
  // Крестик, который очищает поле. Виден, когда в поле есть текст
  clearable?: boolean
  // Многострочное поле, rows — высота в строках
  multiline?: boolean
  rows?: number
}

const UiInput: React.FC<IProps> = (props) => {
  const {
    value,
    onChange,
    type = "text",
    clearable = true,
    multiline = false,
    rows = 10,
    ...common
  } = props

  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  // Крестик после очистки исчезает, поэтому фокус возвращается в поле
  const onClear = (): void => {
    onChange("")
    ref.current?.focus()
  }

  // Иконка-крестик Phosphor задана в теме UiProvider (CloseButton)
  const rightSection =
    clearable && value && !common.disabled ? (
      <CloseButton
        className={styles.clear}
        aria-label="Clear"
        onClick={onClear}
      />
    ) : null

  const fieldProps = {
    ...getFieldProps(common),
    ref,
    value,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(event.currentTarget.value),
    rightSection,
    rightSectionPointerEvents: "all" as const,
  }

  return multiline ? (
    <Textarea {...fieldProps} rows={rows} />
  ) : (
    <TextInput {...fieldProps} type={type} />
  )
}

export default UiInput

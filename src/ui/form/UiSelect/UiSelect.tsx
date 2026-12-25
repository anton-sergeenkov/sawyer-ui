import cn from "classnames"
import { Select } from "@mantine/core"
import { CaretDown } from "@phosphor-icons/react"

import { dropdownClassName, dropdownItemClassName } from "../../shared/dropdown"
import { fieldOptions, getFieldProps } from "../../shared/field"
import type { IFieldProps } from "../../shared/field"

import styles from "./styles.module.css"

// https://mantine.dev/core/select/

export const options = {
  ...fieldOptions,
}

export interface IUiSelectItem {
  value: string
  label: string
}

// Общие пропсы с UiInput — в ui/shared/field
interface IProps extends IFieldProps {
  data: IUiSelectItem[]
  // Пустая строка — ничего не выбрано
  value: string
  onChange: (value: string) => void
}

const UiSelect: React.FC<IProps> = (props) => {
  const { data, value, onChange, ...common } = props

  const { classNames, ...fieldProps } = getFieldProps(common)

  return (
    <Select
      {...fieldProps}
      classNames={{
        ...classNames,
        dropdown: cn(styles.dropdown, dropdownClassName),
        option: cn(styles.option, dropdownItemClassName),
      }}
      data={data}
      value={value || null}
      // Выбранный пункт не снимается повторным кликом, поэтому null не приходит
      allowDeselect={false}
      onChange={(newValue) => newValue !== null && onChange(newValue)}
      checkIconPosition="right"
      rightSection={
        <CaretDown
          weight="bold"
          className={styles.chevron}
          aria-hidden="true"
        />
      }
    />
  )
}

export default UiSelect

import cn from "classnames"
import { Menu } from "@mantine/core"
import { DotsThreeVertical } from "@phosphor-icons/react"

import { dropdownClassName, dropdownItemClassName } from "../../shared/dropdown"

import styles from "./styles.module.css"

// https://mantine.dev/core/menu/

export interface IUiOptionsItem {
  label: string
  href: string
}

interface IProps {
  data: IUiOptionsItem[]
  // Название кнопки для скринридера: на самой кнопке только иконка
  label?: string
  className?: string
}

// Круглая кнопка ⋮ с меню ссылок. Место кнопки задаётся через className
const UiOptions: React.FC<IProps> = (props) => {
  const { data, label = "Options", className } = props

  return (
    // Меню Mantine: закрывается по клику на пункт, клику мимо и Esc,
    // пункты переключаются стрелками
    <Menu
      position="bottom-start"
      offset={8}
      classNames={{
        dropdown: cn(styles.dropdown, dropdownClassName),
        item: cn(styles.item, dropdownItemClassName),
      }}
    >
      <Menu.Target>
        <button
          type="button"
          className={cn(styles.button, className)}
          aria-label={label}
        >
          <DotsThreeVertical weight="bold" aria-hidden="true" />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        {data.map((element, index) => (
          // Пункт — ссылка, открывается в новой вкладке
          <Menu.Item
            key={index}
            component="a"
            href={element.href}
            target="_blank"
            rel="noreferrer"
          >
            {element.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )
}

export default UiOptions

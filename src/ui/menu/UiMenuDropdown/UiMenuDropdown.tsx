import cn from "classnames"
import { Menu } from "@mantine/core"
import { CaretDown } from "@phosphor-icons/react"

import {
  PILL_DEFAULTS,
  getPillClassName,
  pillIconClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillTheme, TPillVariant } from "../../shared/pill"
import type { IMenuItem } from "../../../types/common"

import styles from "./styles.module.css"

// https://mantine.dev/core/menu/

export const options = {
  ...pillOptions,
  position: ["bottom-start", "bottom-end"],
  itemIcon: ["pdf", "doc"],
}

type TPosition = "bottom-start" | "bottom-end"

// Значки пунктов: тип файла по ссылке. Новый вариант — новая строка здесь
const ITEM_ICONS = {
  pdf: "PDF",
  doc: "DOC",
} as const

export type TUiMenuDropdownItemIcon = keyof typeof ITEM_ICONS

export interface IUiMenuDropdownItem extends IMenuItem {
  icon?: TUiMenuDropdownItemIcon
}

interface IProps {
  className?: string
  title: string
  list: IUiMenuDropdownItem[]
  // Вид кнопки — общий с UiLinkButton (см. ui/shared/pill)
  size?: TPillSize
  variant?: TPillVariant
  theme?: TPillTheme
  // Иконка перед названием, например <DownloadSimple weight="bold" />
  icon?: React.ReactNode
  // Выравнивание меню по левому или правому краю кнопки
  position?: TPosition
}

const UiMenuDropdown: React.FC<IProps> = (props) => {
  const {
    className,
    title,
    list,
    size = PILL_DEFAULTS.size,
    variant = PILL_DEFAULTS.variant,
    theme = PILL_DEFAULTS.theme,
    icon = null,
    position = "bottom-start",
  } = props

  return (
    // Выпадающее меню Mantine: закрывается по клику на пункт, клику мимо и Esc,
    // пункты переключаются стрелками. Открытое меню — data-expanded у кнопки
    <Menu
      position={position}
      offset={8}
      classNames={{
        dropdown: styles.dropdown,
        item: styles.item,
        itemSection: styles.itemSection,
      }}
    >
      <Menu.Target>
        <button
          type="button"
          className={cn(getPillClassName({ size, variant, theme }), className)}
        >
          {icon && <span className={pillIconClassName}>{icon}</span>}
          {title}
          <CaretDown weight="bold" className={styles.chevron} />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        {/* Пункты — внешние ссылки, открываются в новой вкладке.
            У отключённого пункта нет href, поэтому по нему нельзя перейти */}
        {list.map((element, index) => (
          <Menu.Item
            key={index}
            component="a"
            href={element.disabled ? undefined : element.path}
            target="_blank"
            rel="noreferrer"
            disabled={!!element.disabled}
            rightSection={
              element.icon ? (
                <span className={styles.badge}>{ITEM_ICONS[element.icon]}</span>
              ) : undefined
            }
          >
            {element.title}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )
}

export default UiMenuDropdown

import cn from "classnames"
import { Menu } from "@mantine/core"
import { CaretDown } from "@phosphor-icons/react"

import { useNavigation } from "../../../provider/UiProvider"
import type { TUiLinkComponent } from "../../../provider/UiProvider"
import {
  PILL_DEFAULTS,
  getPillClassName,
  getPillFontClassName,
  pillIconClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillTheme, TPillVariant } from "../../shared/pill"
import type { IMenuItem } from "../../../types/common"

import styles from "./styles.module.css"

// https://mantine.dev/core/menu/

export const options = {
  ...pillOptions,
  type: ["links", "routes"],
  position: ["bottom-start", "bottom-end"],
  itemEndIcon: ["pdf", "doc"],
}

// links — внешние ссылки и файлы, routes — страницы сайта
type TType = "links" | "routes"

type TPosition = "bottom-start" | "bottom-end"

// Значки пунктов: тип файла по ссылке. Новый вариант — новая строка здесь
const ITEM_END_ICONS = {
  pdf: "PDF",
  doc: "DOC",
} as const

export type TUiMenuDropdownItemEndIcon = keyof typeof ITEM_END_ICONS

export interface IUiMenuDropdownItem extends IMenuItem {
  // Иконка слева от названия, например <User />
  startIcon?: React.ReactNode
  // Значок типа файла справа
  endIcon?: TUiMenuDropdownItemEndIcon
}

interface IProps {
  className?: string
  title: string
  list: IUiMenuDropdownItem[]
  type?: TType
  // Вид кнопки — общий с UiLinkButton (см. ui/shared/pill)
  size?: TPillSize
  variant?: TPillVariant
  theme?: TPillTheme
  // Иконка перед названием, например <DownloadSimple />
  icon?: React.ReactNode
  // Выравнивание меню по левому или правому краю кнопки
  position?: TPosition
}

const UiMenuDropdown: React.FC<IProps> = (props) => {
  const {
    className,
    title,
    list,
    type = "links",
    size = PILL_DEFAULTS.size,
    variant = PILL_DEFAULTS.variant,
    theme = PILL_DEFAULTS.theme,
    icon = null,
    position = "bottom-start",
  } = props

  const { linkComponent, pathname } = useNavigation()

  return (
    // Выпадающее меню Mantine: закрывается по клику на пункт, клику мимо и Esc,
    // пункты переключаются стрелками. Открытое меню — data-expanded у кнопки
    <Menu
      position={position}
      offset={8}
      classNames={{
        dropdown: styles.dropdown,
        // Шрифт пунктов — того же размера, что у кнопки
        item: cn(styles.item, getPillFontClassName(size)),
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
        {list.map((element, index) => {
          const isDisabled = !!element.disabled
          const rightSection = element.endIcon ? (
            <span className={styles.badge}>
              {ITEM_END_ICONS[element.endIcon]}
            </span>
          ) : undefined

          // Страница сайта: ссылка роутера приложения, текущая выделена цветом
          if (type === "routes" && !isDisabled) {
            return (
              <Menu.Item<TUiLinkComponent>
                key={index}
                component={linkComponent}
                href={element.path}
                aria-current={pathname === element.path ? "page" : undefined}
                leftSection={element.startIcon}
                rightSection={rightSection}
              >
                {element.title}
              </Menu.Item>
            )
          }

          // Внешняя ссылка: открывается в новой вкладке.
          // У отключённого пункта нет href, поэтому по нему нельзя перейти
          return (
            <Menu.Item
              key={index}
              component="a"
              href={isDisabled ? undefined : element.path}
              target="_blank"
              rel="noreferrer"
              disabled={isDisabled}
              leftSection={element.startIcon}
              rightSection={rightSection}
            >
              {element.title}
            </Menu.Item>
          )
        })}
      </Menu.Dropdown>
    </Menu>
  )
}

export default UiMenuDropdown

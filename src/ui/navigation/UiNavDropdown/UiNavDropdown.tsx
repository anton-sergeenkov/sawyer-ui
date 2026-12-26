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
  pillLabelClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillTheme, TPillVariant } from "../../shared/pill"
import { dropdownClassName, dropdownItemClassName } from "../../shared/dropdown"
import type { IMenuItem } from "../../../types/common"
import { checkIsExternal } from "../../../utils"

import styles from "./styles.module.css"

// https://mantine.dev/core/menu/

export const options = {
  ...pillOptions,
  type: ["links", "routes"],
  position: ["bottom-start", "bottom-end"],
}

// links — внешние ссылки и файлы, routes — страницы сайта
type TType = "links" | "routes"

type TPosition = "bottom-start" | "bottom-end"

// Значки пунктов: тип файла по ссылке. Новый вариант — новая строка здесь
const ITEM_RIGHT_SECTIONS = {
  pdf: "PDF",
  doc: "DOC",
} as const

export type TUiNavDropdownItemRightSection = keyof typeof ITEM_RIGHT_SECTIONS

export interface IUiNavDropdownItem extends IMenuItem {
  // Иконка слева от названия, например <User />
  leftSection?: React.ReactNode
  // Значок типа файла справа
  rightSection?: TUiNavDropdownItemRightSection
}

interface IProps {
  className?: string
  label: string
  data: IUiNavDropdownItem[]
  type?: TType
  // Вид кнопки — общий с UiButton (см. ui/shared/pill)
  size?: TPillSize
  variant?: TPillVariant
  theme?: TPillTheme
  // Иконка перед названием, например <DownloadSimple />
  leftSection?: React.ReactNode
  // Выравнивание меню по левому или правому краю кнопки
  position?: TPosition
}

const UiNavDropdown: React.FC<IProps> = (props) => {
  const {
    className,
    label,
    data,
    type = "links",
    size = PILL_DEFAULTS.size,
    variant = PILL_DEFAULTS.variant,
    theme = PILL_DEFAULTS.theme,
    leftSection = null,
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
        dropdown: cn(styles.dropdown, dropdownClassName),
        // Шрифт пунктов — того же размера, что у кнопки
        item: cn(
          styles.item,
          dropdownItemClassName,
          getPillFontClassName(size),
        ),
        itemSection: styles.itemSection,
      }}
    >
      <Menu.Target>
        <button
          type="button"
          className={cn(getPillClassName({ size, variant, theme }), className)}
        >
          {leftSection && (
            <span className={pillIconClassName} aria-hidden="true">
              {leftSection}
            </span>
          )}
          <span className={pillLabelClassName}>{label}</span>
          <CaretDown
            weight="bold"
            className={styles.chevron}
            aria-hidden="true"
          />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        {data.map((element, index) => {
          const isDisabled = !!element.disabled
          const leftSection = element.leftSection ? (
            <span className={styles.icon} aria-hidden="true">
              {element.leftSection}
            </span>
          ) : undefined
          const rightSection = element.rightSection ? (
            <span className={styles.badge}>
              {ITEM_RIGHT_SECTIONS[element.rightSection]}
            </span>
          ) : undefined

          // Страница сайта: ссылка роутера приложения, текущая выделена цветом
          if (
            type === "routes" &&
            !isDisabled &&
            !checkIsExternal(element.href)
          ) {
            return (
              <Menu.Item<TUiLinkComponent>
                key={index}
                component={linkComponent}
                href={element.href}
                aria-current={pathname === element.href ? "page" : undefined}
                leftSection={leftSection}
                rightSection={rightSection}
              >
                {element.label}
              </Menu.Item>
            )
          }

          // Другой сайт или файл: открывается в новой вкладке.
          // У отключённого пункта нет href, поэтому по нему нельзя перейти
          return (
            <Menu.Item
              key={index}
              component="a"
              href={isDisabled ? undefined : element.href}
              target="_blank"
              rel="noreferrer"
              disabled={isDisabled}
              leftSection={leftSection}
              rightSection={rightSection}
            >
              {element.label}
            </Menu.Item>
          )
        })}
      </Menu.Dropdown>
    </Menu>
  )
}

export default UiNavDropdown

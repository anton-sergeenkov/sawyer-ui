import cn from "classnames"
import { Tabs } from "@mantine/core"
import type { TitleOrder } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import { ArrowUpRight } from "@phosphor-icons/react"

import UiButton from "../../form/UiButton"
import UiQrCard from "../UiQrCard"
import type { IUiQrCardLink } from "../UiQrCard"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

// https://mantine.dev/core/tabs/

// Ширина, до которой список — строка над кодом. Та же, что в styles.module.css
const MEDIA_ROW = "(max-width: 960px)"

export interface IUiQrPanelItem {
  label: string
  // Иконка в списке и в центре кода, например <GithubLogo />
  // из @phosphor-icons/react
  icon?: React.ReactNode
  // Адрес для QR-кода: код рисует UiQrCode
  value?: string
  // Или готовая картинка кода: импорт или адрес файла. Если задана, value не нужен
  src?: IStaticImageData | string
  // Описание кода для скринридера. Нет — «QR code: <label>»
  alt?: string
  // label — подпись под названием, href — куда ведёт кнопка
  link?: IUiQrCardLink
}

interface IProps {
  data: IUiQrPanelItem[]
  // Текст кнопки-ссылки рядом с кодом
  buttonLabel?: string
  // Уровень заголовка рядом с кодом: 2 — h2, 3 — h3 и т.д.
  // На размер шрифта не влияет
  order?: TitleOrder
  // Наименьшая сетка кодов, нарисованных по value (см. UiQrCode)
  minModules?: number
  className?: string
}

// Панель с QR-кодами: слева список, справа код выбранного пункта.
// Первый пункт выбран сразу
const UiQrPanel: React.FC<IProps> = (props) => {
  const { data, buttonLabel = "Open", order = 3, minModules, className } = props

  const Heading = `h${order}` as const

  const isRow = useMediaQuery(MEDIA_ROW)

  return (
    // Вкладки Mantine без его стилей: роли и переключение стрелками:
    // ↑ ↓ в столбце, ← → в строке.
    // display-none — все коды сразу на странице, при выборе ничего не грузится
    <Tabs
      unstyled
      defaultValue="0"
      orientation={isRow ? "horizontal" : "vertical"}
      keepMountedMode="display-none"
      className={cn(styles.container, className)}
      classNames={{
        list: styles.list,
        tab: styles.tab,
        tabSection: styles.tabIcon,
        tabLabel: styles.tabLabel,
        panel: styles.panel,
      }}
      // Иконка только украшает название: скринридер её пропускает
      attributes={{ tabSection: { "aria-hidden": true } }}
    >
      <Tabs.List>
        {data.map((element, index) => (
          <Tabs.Tab
            key={index}
            value={String(index)}
            leftSection={element.icon}
          >
            <span className={styles.tabTitle}>{element.label}</span>
            {element.link && (
              <span className={styles.tabText}>{element.link.label}</span>
            )}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {data.map((element, index) => {
        const { label, icon, value, src, alt, link } = element

        return (
          <Tabs.Panel key={index} value={String(index)}>
            <UiQrCard
              className={styles.card}
              icon={icon}
              value={value}
              src={src}
              minModules={minModules}
              alt={alt ?? `QR code: ${label}`}
            />

            <div className={styles.details}>
              <Heading className={styles.title}>{label}</Heading>
              {link && (
                <>
                  <p className={styles.text}>{link.label}</p>
                  <UiButton
                    className={styles.button}
                    href={link.href}
                    size="sm"
                    variant="outline"
                    rightSection={<ArrowUpRight aria-hidden="true" />}
                  >
                    {buttonLabel}
                  </UiButton>
                </>
              )}
            </div>
          </Tabs.Panel>
        )
      })}
    </Tabs>
  )
}

export default UiQrPanel

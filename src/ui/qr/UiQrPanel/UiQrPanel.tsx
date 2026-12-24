import cn from "classnames"
import { Tabs } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import { ArrowUpRight } from "@phosphor-icons/react"

import UiLinkButton from "../../new/UiLinkButton"
import UiQrCard from "../UiQrCard"
import type { IUiQrCardLink } from "../UiQrCard"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

// https://mantine.dev/core/tabs/

// Ширина, до которой список — строка над кодом. Та же, что в styles.module.css
const MEDIA_ROW = "(max-width: 960px)"

export interface IUiQrPanelItem {
  title: string
  // Иконка в списке и в центре кода, например <GithubLogo />
  // из @phosphor-icons/react
  icon?: React.ReactNode
  // Адрес для QR-кода: код рисует UiQrCode
  value?: string
  // Или готовая картинка кода: импорт или адрес файла. Если задана, value не нужен
  img?: IStaticImageData | string
  // Описание кода для скринридера. Нет — «QR code: <title>»
  alt?: string
  // title — подпись под названием, href — куда ведёт кнопка
  link?: IUiQrCardLink
}

interface IProps {
  list: IUiQrPanelItem[]
  // Текст кнопки-ссылки рядом с кодом
  buttonTitle?: string
  // Наименьшая сетка кодов, нарисованных по value (см. UiQrCode)
  minModules?: number
  className?: string
}

// Панель с QR-кодами: слева список, справа код выбранного пункта.
// Первый пункт выбран сразу
const UiQrPanel: React.FC<IProps> = (props) => {
  const { list, buttonTitle = "Open", minModules, className } = props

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
    >
      <Tabs.List>
        {list.map((element, index) => (
          <Tabs.Tab
            key={index}
            value={String(index)}
            leftSection={element.icon}
          >
            <span className={styles.tabTitle}>{element.title}</span>
            {element.link && (
              <span className={styles.tabText}>{element.link.title}</span>
            )}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {list.map((element, index) => {
        const { title, icon, value, img, alt, link } = element

        return (
          <Tabs.Panel key={index} value={String(index)}>
            <UiQrCard
              className={styles.card}
              icon={icon}
              value={value}
              img={img}
              minModules={minModules}
              alt={alt ?? `QR code: ${title}`}
            />

            <div className={styles.details}>
              <h3 className={styles.title}>{title}</h3>
              {link && (
                <>
                  <p className={styles.text}>{link.title}</p>
                  <UiLinkButton
                    className={styles.button}
                    href={link.href}
                    variant="outline"
                  >
                    {buttonTitle}
                    <ArrowUpRight className={styles.arrow} aria-hidden="true" />
                  </UiLinkButton>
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

import UiNavDropdown from "../UiNavDropdown"
import UiNavLink from "../UiNavLink"
import type { IMenuItem } from "../../../types/common"

import styles from "./styles.module.css"

// Аналога в Mantine нет, похожий пример: https://ui.mantine.dev/component/header-simple/

export interface IUiNavMenuItem extends IMenuItem {
  // Иконка слева от названия, например <User />. Видна только в списке кнопки
  leftSection?: React.ReactNode
}

interface IProps {
  data: IUiNavMenuItem[]
  // Текст кнопки, которая заменяет ссылки на узком экране
  label?: string
  className?: string
}

// Меню сайта: ссылки в ряд, на экране до 600px — кнопка со списком.
// В разметке есть оба вида, лишний скрыт стилями. Выбирать вид в коде нельзя:
// сервер не знает ширину экрана, и меню менялось бы уже после загрузки страницы
const UiNavMenu: React.FC<IProps> = (props) => {
  const { data, label = "Menu", className } = props

  return (
    <nav className={className}>
      <ul className={styles.list}>
        {data.map((element, index) => (
          <li key={index}>
            <UiNavLink
              label={element.label}
              href={element.href}
              disabled={element.disabled}
            />
          </li>
        ))}
      </ul>

      <div className={styles.dropdown}>
        <UiNavDropdown
          label={label}
          type="routes"
          size="xs"
          variant="subtle"
          data={data}
        />
      </div>
    </nav>
  )
}

export default UiNavMenu

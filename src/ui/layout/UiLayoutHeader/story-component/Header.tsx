import cn from "classnames"

import UiMenuItemRoutes from "../../../menu/UiMenuItemRoutes"
import UiMenuItemHash from "../../../menu/UiMenuItemHash"
import UiMenuDropdown from "../../../new/UiMenuDropdown"

import styles from "./Header.module.css"

const ROUTES = [
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Contacts",
    path: "/contacts",
  },
]

const ROUTES_LINKS = [
  {
    title: "Google",
    path: "https://www.google.com/",
  },
  {
    title: "Yandex",
    path: "https://ya.ru/",
  },
]

const THEME_MENU = "light-blue"

const Header: React.FC = () => {
  return (
    <ul>
      {/* Links (Desktop + Mobile) */}
      <li>
        <UiMenuDropdown
          type="links"
          size="sm"
          theme="blue"
          list={ROUTES_LINKS}
          title="Links"
        />
      </li>

      {/* Routes (Mobile) */}
      <li className={cn(styles.mobile)}>
        <UiMenuDropdown
          type="routes"
          size="sm"
          variant="text"
          theme="dark"
          list={ROUTES}
          title="Menu"
        />
      </li>

      {/* Routes (Desktop) */}
      {ROUTES.map((element, index) => (
        <li className={cn(styles.desktop)} key={index}>
          <UiMenuItemRoutes theme={THEME_MENU} item={element} />
        </li>
      ))}

      {/* Hask (Desktop) */}
      <li className={cn(styles.desktop)}>
        <UiMenuItemHash
          theme={THEME_MENU}
          item={{
            title: "Section",
            hash: "section",
          }}
        />
      </li>
    </ul>
  )
}

export default Header

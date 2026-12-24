import cn from "classnames"

import UiMenuDropdown from "../../../navigation/UiMenuDropdown"
import UiMenuLink from "../../../navigation/UiMenuLink"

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
          <UiMenuLink item={element} />
        </li>
      ))}

      {/* Hash (Desktop) */}
      <li className={cn(styles.desktop)}>
        <UiMenuLink item={{ title: "Section", path: "#section" }} />
      </li>
    </ul>
  )
}

export default Header

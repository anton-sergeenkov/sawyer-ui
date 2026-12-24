import cn from "classnames"

import UiNavDropdown from "../../../navigation/UiNavDropdown"
import UiNavLink from "../../../navigation/UiNavLink"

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
        <UiNavDropdown
          type="links"
          size="sm"
          theme="blue"
          list={ROUTES_LINKS}
          title="Links"
        />
      </li>

      {/* Routes (Mobile) */}
      <li className={cn(styles.mobile)}>
        <UiNavDropdown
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
          <UiNavLink item={element} />
        </li>
      ))}

      {/* Hash (Desktop) */}
      <li className={cn(styles.desktop)}>
        <UiNavLink item={{ title: "Section", path: "#section" }} />
      </li>
    </ul>
  )
}

export default Header

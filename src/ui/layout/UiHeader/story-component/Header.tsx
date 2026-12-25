import cn from "classnames"

import UiNavDropdown from "../../../navigation/UiNavDropdown"
import UiNavLink from "../../../navigation/UiNavLink"

import styles from "./Header.module.css"

const ROUTES = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contacts",
    href: "/contacts",
  },
]

const ROUTES_LINKS = [
  {
    label: "Google",
    href: "https://www.google.com/",
  },
  {
    label: "Yandex",
    href: "https://ya.ru/",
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
          data={ROUTES_LINKS}
          label="Links"
        />
      </li>

      {/* Routes (Mobile) */}
      <li className={cn(styles.mobile)}>
        <UiNavDropdown
          type="routes"
          size="sm"
          variant="subtle"
          theme="dark"
          data={ROUTES}
          label="Menu"
        />
      </li>

      {/* Routes (Desktop) */}
      {ROUTES.map((element, index) => (
        <li className={cn(styles.desktop)} key={index}>
          <UiNavLink label={element.label} href={element.href} />
        </li>
      ))}

      {/* Hash (Desktop) */}
      <li className={cn(styles.desktop)}>
        <UiNavLink label="Section" href="#section" />
      </li>
    </ul>
  )
}

export default Header

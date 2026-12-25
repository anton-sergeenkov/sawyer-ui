import { useMemo } from "react"
import { CloseButton, MantineProvider, createTheme } from "@mantine/core"
import { X } from "@phosphor-icons/react"

import { NavigationContext } from "./NavigationContext"
import type { TUiLinkComponent } from "./NavigationContext"

import styles from "./styles.module.css"

// https://mantine.dev/theming/mantine-provider/

// Тема Mantine для компонентов sawyer-ui
const theme = createTheme({
  // Шрифт компонентов Mantine (поля ввода и т.п.). Сам Roboto подключает приложение
  fontFamily: "Roboto, Helvetica, Arial, sans-serif",
  // Кнопки не сдвигаются вниз при нажатии
  activeClassName: "",
  // Рамка фокуса — как у остальных компонентов, вместо синей рамки Mantine
  focusClassName: styles.focus,
  components: {
    // Крестик закрытия во всех компонентах Mantine (например, в UiAlert) — иконка Phosphor
    CloseButton: CloseButton.extend({
      defaultProps: {
        icon: <X weight="bold" aria-hidden="true" />,
      },
    }),
  },
})

interface IProps {
  // Ссылка роутера приложения, например Link из next/link. Нет — обычный <a>
  linkComponent?: TUiLinkComponent
  // Текущий путь: по нему выделяется активный пункт меню
  pathname?: string | null
  children: React.ReactNode
}

// Провайдер Mantine с темой sawyer-ui. Без него компоненты пакета не работают:
// приложение оборачивает в него содержимое корневого layout
const UiProvider: React.FC<IProps> = (props) => {
  const { linkComponent = "a", pathname, children } = props

  const navigation = useMemo(
    () => ({ linkComponent, pathname }),
    [linkComponent, pathname],
  )

  return (
    // У ui-kit только светлая тема, поэтому она задана жёстко
    // и не зависит от системных настроек
    <MantineProvider theme={theme} forceColorScheme="light">
      <NavigationContext.Provider value={navigation}>
        {children}
      </NavigationContext.Provider>
    </MantineProvider>
  )
}

export default UiProvider

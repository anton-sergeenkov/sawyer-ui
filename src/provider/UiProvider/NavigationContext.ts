import { createContext, useContext } from "react"

// Компонент ссылки приложения. Получает те же пропсы, что и тег <a>
export type TUiLinkComponent =
  "a" | React.ComponentType<React.ComponentProps<"a"> & { href: string }>

interface INavigationContext {
  linkComponent: TUiLinkComponent
  pathname?: string | null
}

// Навигация приложения для компонентов со ссылками на страницы сайта.
// Пакет не зависит от роутера: ссылку и текущий путь передаёт UiProvider
export const NavigationContext = createContext<INavigationContext>({
  linkComponent: "a",
})

export const useNavigation = () => useContext(NavigationContext)

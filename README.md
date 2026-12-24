# UiKit SawyerUi

## Команды

### Публикация и установка пакета

```bash
npm version patch # повысить версию (patch | minor | major)
npm login # вход в аккаунт
npm publish # публикация проекта
```

```bash
npm install sawyer-ui@latest # установка последней версии в приложение
npm install sawyer-ui@latest --prefer-online # принудительная проверка реестра
```

### Разработка

```bash
npm i             # установка зависимостей
npm run storybook # Storybook (@storybook/react-vite) на http://localhost:6006
npm run build     # сборка пакета в dist: index.js, styles.css и типы
npm run lint      # ESLint
npm run deploy    # сборка Storybook и публикация на GitHub Pages
```

---

## Ссылки

### Библиотека

- https://anton-sergeenkov.github.io/sawyer-ui/ - StoryBook для Ui-Kit
- https://github.com/anton-sergeenkov/sawyer-ui - Репозиторий

### Основные зависимости

- https://mantine.dev/ - Mantine UI
- https://phosphoricons.com/ - Иконки Phosphor

---

## Подключение в приложение

### Подключение

Пакет — обычная React-библиотека: работает в Next.js, Vite и других сборщиках. Стили пакета (CSS-переменные, базовые глобальные стили, стили Mantine и компонентов) и провайдер `UiProvider` подключаются один раз — в корне приложения:

```tsx
import { UiProvider } from "sawyer-ui"
import "sawyer-ui/styles.css"

const App = () => (
  <UiProvider>
    <Page />
  </UiProvider>
)
```

`UiProvider` — провайдер Mantine (`MantineProvider`) с темой sawyer-ui: без него компоненты пакета не работают.

Стили Mantine лежат в `@layer mantine`, поэтому любые стили приложения без слоя переопределяют их независимо от порядка подключения. Глобальный сброс Mantine (`baseline.css`, стили `body`) в пакет не входит — базовые стили задаёт sawyer-ui.

Чтобы `className`, переданный компоненту со страницы, переопределял стили пакета, CSS должен подключаться в порядке импорта. В Next.js это нужно включить: по умолчанию он объединяет CSS-файлы и может поставить стили пакета из layout после стилей страницы, поэтому в `next.config.js` задаётся строгий порядок:

```js
// next.config.js
const nextConfig = {
  experimental: {
    cssChunking: "strict",
  },
}
```

Компоненты, хуки и типы импортируются из пакета по имени:

```tsx
import { UiLayoutSection, UiHeaderSection, UiChips } from "sawyer-ui"
import type { IMenuItem, IStaticImageData } from "sawyer-ui"
```

Все компоненты пакета клиентские (бандл помечен директивой `"use client"`), поэтому их можно импортировать и в серверных компонентах Next.js.

### Шрифты

Шрифт в пакет не входит, его подключает приложение. Компоненты задают только насыщенность: 300, 400, 500 и 700, а семейство наследуют от `<html>`. Поэтому один и тот же компонент набирается любым шрифтом приложения.

Next.js, через `next/font`:

```tsx
// app/layout.tsx
import { Roboto } from "next/font/google"

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin", "cyrillic"],
})

// <html lang="en" className={roboto.className}>
```

Vite и другие сборщики, через `@fontsource/roboto`:

```css
@import "@fontsource/roboto/300.css";
@import "@fontsource/roboto/400.css";
@import "@fontsource/roboto/500.css";
@import "@fontsource/roboto/700.css";

html {
  font-family: "Roboto", sans-serif;
}
```

### Иконки

Компоненты используют иконки [Phosphor](https://phosphoricons.com/) (`@phosphor-icons/react`). Иконку можно передать и в проп компонента, например `endIcon` у `UiButton`: для этого приложению нужно установить `@phosphor-icons/react` (или другой набор иконок).

```ts
import { ArrowCircleDown } from "@phosphor-icons/react"
```

```tsx
<UiButton endIcon={<ArrowCircleDown weight="bold" />} onClick={onClick}>
  Download
</UiButton>
```

### Навигация

`UiMenuItemRoutes`, `UiMenuDropdown` с `type="routes"` и ссылка в `UiSectionTitle` ведут на страницы сайта. Роутер приложения передаётся в `UiProvider`:

- `linkComponent` — компонент ссылки, принимает те же пропсы, что и `<a>`. Нет — обычный `<a>`, переход с перезагрузкой страницы
- `pathname` — текущий путь: по нему выделяется активный пункт меню. Нет — активного пункта нет

В Next.js это клиентский компонент, в который оборачивается содержимое `app/layout.tsx`:

```tsx
// components/Providers.tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { UiProvider } from "sawyer-ui"

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <UiProvider linkComponent={Link} pathname={usePathname()}>
    {children}
  </UiProvider>
)

export default Providers
```

У `Link` из React Router адрес передаётся в `to`, а не в `href`, поэтому ему нужна обёртка:

```tsx
const RouterLink = ({ href, ...props }: React.ComponentProps<"a">) => (
  <Link to={href ?? "/"} {...props} />
)
```

```tsx
<UiMenuItemRoutes
  theme="light-blue"
  item={{ title: "Stack", path: "/stack" }}
/>
```

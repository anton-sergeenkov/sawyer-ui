# UiKit SawyerUi

## Команды

### Публикация и установка пакета

```bash
npm version patch # Повысить версию (patch | minor | major)
npm login # Вход в аккаунт
npm publish # Публикация проекта
```

```bash
npm install sawyer-ui@latest # Установка последней версии в приложение
npm install sawyer-ui@latest --prefer-online # Принудительная проверка реестра
```

## Подключить Ui-Kit локально

**В приложении**

```bash
npm run ui:local # Подключить соседнюю папку вместо пакета из npm (один раз)
npm i # Выключить — вернуть пакет из npm
```

**Запустить в двух терминалах**

```bash
npm run build:watch # Sawyer-Ui
npm run dev # Приложение
```

---

## Ссылки

- https://anton-sergeenkov.github.io/sawyer-ui/ - StoryBook для Ui-Kit
- https://github.com/anton-sergeenkov/sawyer-ui - Репозиторий

---

## Документация

- [Installation](https://anton-sergeenkov.github.io/sawyer-ui/?path=/docs/docs-installation--docs) - Подключение в приложение: стили, провайдер, шрифты, иконки, навигация
- [Development](https://anton-sergeenkov.github.io/sawyer-ui/?path=/docs/docs-development--docs) - Разработка: установка, команды, новый компонент, публикация

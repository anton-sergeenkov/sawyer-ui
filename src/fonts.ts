import { Nunito_Sans, Roboto } from "next/font/google"

// Шрифты подключаются через next/font. Модуль собирается в отдельную точку входа
// "sawyer-ui/fonts" без директивы "use client", поэтому шрифты можно импортировать
// в серверном app/layout.tsx приложения.
//
// Компоненты пакета шрифт не задают: семейство наследуется от класса шрифта на <html>
// приложения, а насыщенность (300, 400, 700…) задают стили компонентов.
//
// Шрифты не предзагружаются (preload: false): next/font предзагружает все объявленные
// в модуле шрифты, как только приложение импортирует из него хотя бы один, — сайт на
// Nunito Sans скачивал бы и все файлы Roboto. Без предзагрузки браузер скачивает только
// файлы, которыми действительно набран текст (и только нужные подмножества: latin, cyrillic)
//
// next/font прописывает font-weight в className, только если у шрифта одна насыщенность.
// Поэтому семейства с несколькими насыщенностями (roboto, nunitoSans) задают классом
// только font-family, а насыщенность берётся из CSS: font-weight: 500 или 700
// рисуется настоящим начертанием, а не обычным или искусственно утолщённым

/***************************************************
ROBOTO
/***************************************************/

// Семейство целиком — для <html> приложения: 300, 400, 500, 700
export const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

// Одна насыщенность: класс задаёт и семейство, и font-weight
export const robotoThin = Roboto({
  weight: "100",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

export const robotoLight = Roboto({
  weight: "300",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

export const robotoRegular = Roboto({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

/***************************************************
NUNITO SANS
/***************************************************/

// Базовые начертания: 300 Light (как у robotoLight — чипсы, описания), 400 Regular,
// 600 SemiBold, 700 Bold, 800 ExtraBold
export const nunitoSans = Nunito_Sans({
  weight: ["300", "400", "600", "700", "800"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

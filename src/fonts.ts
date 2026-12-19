import { Nunito_Sans, Roboto } from "next/font/google"

// Шрифты подключаются через next/font. Модуль собирается в отдельную точку входа
// "sawyer-ui/fonts" без директивы "use client", поэтому шрифты можно импортировать
// и в серверном app/layout.tsx приложения, и в компонентах пакета.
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
})

// Одна насыщенность: класс задаёт и семейство, и font-weight
export const robotoThin = Roboto({
  weight: "100",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

export const robotoLight = Roboto({
  weight: "300",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

export const robotoRegular = Roboto({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

/***************************************************
NUNITO SANS
/***************************************************/

// Базовые начертания: 400 Regular, 600 SemiBold, 700 Bold, 800 ExtraBold.
// Без предзагрузки: компоненты импортируют этот модуль, и next/font предзагружает
// все объявленные в нём шрифты на каждой странице приложения. С preload: false файл
// скачивается, только когда текст набран Nunito Sans
export const nunitoSans = Nunito_Sans({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  preload: false,
})

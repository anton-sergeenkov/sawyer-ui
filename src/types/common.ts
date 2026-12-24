// Импорт картинки в Next.js — объект: import image from "./image.svg".
// В Vite и других сборщиках это строка, поэтому компоненты принимают и её
export interface IStaticImageData {
  src: string
  height: number
  width: number
  blurDataURL?: string
  blurWidth?: number
  blurHeight?: number
}

export interface IMenuItem {
  title: string
  path: string
  // FIXME: Not correct
  disabled?: boolean
}

export type TOnClick = (event: React.SyntheticEvent) => void | null

export interface IListCommon {
  title: string
  items: string[]
}

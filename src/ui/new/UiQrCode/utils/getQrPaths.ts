import { encode } from "uqr"

// Размер модуля (клетки кода) в единицах viewBox
export const MODULE = 10
// Угловые квадраты-метки, по которым камера находит код, — всегда 7×7 модулей
const EYE = 7
const DOT_RADIUS = 4
// Доля стороны кода под иконку в центре. Уровень коррекции H восстанавливает
// до 30% кода, иконка закрывает около 6–8%
const ICON_PART = 0.24
// Сетка кода растёт ступенями: 21, 25, 29 … 177 модулей — версии 1–40
const MAX_VERSION = 40

// Наименьшая версия, у которой сторона не меньше minModules
const getMinVersion = (minModules: number): number =>
  Math.min(Math.max(Math.ceil((minModules - 17) / 4), 1), MAX_VERSION)

export interface IQrPaths {
  // Сторона кода в единицах viewBox
  size: number
  // Сторона пустого квадрата в центре: 0, если иконки нет
  iconSize: number
  dots: string
  eyes: string
}

// Квадрат со скруглёнными углами
const getSquare = (x: number, y: number, side: number, r: number): string => {
  const line = side - 2 * r

  return [
    `M${x + r} ${y}`,
    `h${line}a${r} ${r} 0 0 1 ${r} ${r}`,
    `v${line}a${r} ${r} 0 0 1 ${-r} ${r}`,
    `h${-line}a${r} ${r} 0 0 1 ${-r} ${-r}`,
    `v${-line}a${r} ${r} 0 0 1 ${r} ${-r}z`,
  ].join("")
}

const getDot = (x: number, y: number): string => {
  const r = DOT_RADIUS
  const left = x * MODULE + MODULE / 2 - r
  const middle = y * MODULE + MODULE / 2

  return `M${left} ${middle}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`
}

// Метка: рамка 7×7 толщиной в модуль и квадрат 3×3 внутри.
// Дырку в рамке даёт fill-rule="evenodd"
const getEye = (x: number, y: number): string => {
  const left = x * MODULE
  const top = y * MODULE

  return [
    getSquare(left, top, EYE * MODULE, 12),
    getSquare(left + MODULE, top + MODULE, (EYE - 2) * MODULE, 8),
    getSquare(left + 2 * MODULE, top + 2 * MODULE, (EYE - 4) * MODULE, 8),
  ].join("")
}

// Контуры QR-кода для SVG: точки, угловые метки и место под иконку
export const getQrPaths = (
  value: string,
  isIcon: boolean,
  minModules = 0,
): IQrPaths => {
  const { data } = encode(value, {
    ecc: "H",
    border: 0,
    minVersion: getMinVersion(minModules),
  })

  const count = data.length
  // Сторона кода всегда нечётная: нечётный квадрат встаёт ровно по центру
  const iconCount = isIcon ? 2 * Math.floor((count * ICON_PART) / 2) + 1 : 0
  const iconStart = (count - iconCount) / 2
  const iconEnd = iconStart + iconCount

  const isEye = (x: number, y: number) =>
    (x < EYE && y < EYE) ||
    (x >= count - EYE && y < EYE) ||
    (x < EYE && y >= count - EYE)

  const isUnderIcon = (x: number, y: number) =>
    x >= iconStart && x < iconEnd && y >= iconStart && y < iconEnd

  const dots = data
    .flatMap((row, y) =>
      row.map((isDark, x) =>
        isDark && !isEye(x, y) && !isUnderIcon(x, y) ? getDot(x, y) : "",
      ),
    )
    .join("")

  const eyes = [
    getEye(0, 0),
    getEye(count - EYE, 0),
    getEye(0, count - EYE),
  ].join("")

  return { size: count * MODULE, iconSize: iconCount * MODULE, dots, eyes }
}

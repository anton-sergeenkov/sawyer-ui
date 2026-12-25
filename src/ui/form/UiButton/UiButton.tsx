import cn from "classnames"

import {
  PILL_DEFAULTS,
  getPillClassName,
  pillIconClassName,
  pillLabelClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillTheme, TPillVariant } from "../../shared/pill"

// Аналог в Mantine: https://mantine.dev/core/button/

export const options = {
  ...pillOptions,
}

interface ICommonProps {
  className?: string
  children: React.ReactNode
  // Вид кнопки — общий с UiNavDropdown (см. ui/shared/pill)
  size?: TPillSize
  variant?: TPillVariant
  theme?: TPillTheme
  // Иконки слева и справа от текста, например <DownloadSimple />
  leftSection?: React.ReactNode
  rightSection?: React.ReactNode
}

// Остальные атрибуты <a> или <button> (onClick, ref, id, aria-* и т.п.) передаются
// элементу: так кнопку можно сделать целью выпадающего меню (Menu.Target из Mantine)
type TAttributes<T extends "a" | "button"> = Omit<
  React.ComponentPropsWithRef<T>,
  keyof ICommonProps
>

interface ILinkProps extends ICommonProps, TAttributes<"a"> {
  href: string
}

interface IButtonProps extends ICommonProps, TAttributes<"button"> {
  href?: undefined
}

type TProps = ILinkProps | IButtonProps

// Кнопка-пилюля. С href — ссылка <a>, без него — кнопка <button>
const UiButton: React.FC<TProps> = (props) => {
  const {
    className,
    children,
    size = PILL_DEFAULTS.size,
    variant = PILL_DEFAULTS.variant,
    theme = PILL_DEFAULTS.theme,
    leftSection = null,
    rightSection = null,
    ...attributes
  } = props

  const classButton = cn(getPillClassName({ size, variant, theme }), className)

  const content = (
    <>
      {leftSection && (
        <span className={pillIconClassName} aria-hidden="true">
          {leftSection}
        </span>
      )}
      <span className={pillLabelClassName}>{children}</span>
      {rightSection && (
        <span className={pillIconClassName} aria-hidden="true">
          {rightSection}
        </span>
      )}
    </>
  )

  if (attributes.href !== undefined) {
    // По умолчанию ссылка открывается в новой вкладке, как у UiAnchor
    const { target = "_blank", ...linkAttributes } = attributes

    return (
      <a
        rel={target === "_blank" ? "noreferrer" : undefined}
        {...linkAttributes}
        target={target}
        className={classButton}
      >
        {content}
      </a>
    )
  }

  const { type = "button", ...buttonAttributes } = attributes

  return (
    <button {...buttonAttributes} type={type} className={classButton}>
      {content}
    </button>
  )
}

export default UiButton

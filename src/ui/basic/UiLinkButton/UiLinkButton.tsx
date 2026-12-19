import cn from "classnames"

import {
  PILL_DEFAULTS,
  getPillClassName,
  pillIconClassName,
  pillOptions,
} from "../../shared/pill"
import type { TPillSize, TPillTheme, TPillVariant } from "../../shared/pill"

export const options = {
  ...pillOptions,
}

interface IProps {
  className?: string
  children: React.ReactNode
  href: string
  // По умолчанию ссылка открывается в новой вкладке, как у UiLink
  target?: string
  // Вид кнопки — общий с UiMenuDropdown (см. ui/shared/pill)
  size?: TPillSize
  variant?: TPillVariant
  theme?: TPillTheme
  // Иконка перед текстом, например <GithubLogo weight="fill" />
  icon?: React.ReactNode
}

// Ссылка в виде кнопки-пилюли
const UiLinkButton: React.FC<IProps> = (props) => {
  const {
    className,
    children,
    href,
    target = "_blank",
    size = PILL_DEFAULTS.size,
    variant = PILL_DEFAULTS.variant,
    theme = PILL_DEFAULTS.theme,
    icon = null,
  } = props

  return (
    <a
      className={cn(getPillClassName({ size, variant, theme }), className)}
      href={href}
      target={target}
      rel={target === "_blank" ? "noreferrer" : undefined}
    >
      {icon && <span className={pillIconClassName}>{icon}</span>}
      {children}
    </a>
  )
}

export default UiLinkButton
